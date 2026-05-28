import { useCallback, useEffect, useRef, useState } from 'react';
import { getRecordingPermissionsAsync, requestRecordingPermissionsAsync } from 'expo-audio';
import { NativeModules } from 'react-native';

import { PitchDetectionState } from './pitch.types';
import {
  frequencyToNoteName,
  getFrequencyForNote,
  isFrequencyInBeginnerRange,
} from './pitchUtils';

const MIN_STABLE_DURATION_MS = 350;
const MIN_REAL_FREQUENCY = 1;

type PitchyModule = {
  default: {
    init: (config?: { bufferSize?: number; minVolume?: number; algorithm?: 'ACF2+' }) => void;
    start: () => Promise<boolean>;
    stop: () => Promise<boolean>;
    addListener: (callback: (event: { pitch: number }) => void) => { remove: () => void };
  };
};

export function usePitchDetection(): PitchDetectionState {
  const [isListening, setIsListening] = useState(false);
  const [frequency, setFrequency] = useState<number | null>(null);
  const [detectedNote, setDetectedNote] = useState<string | null>(null);
  const [confidence, setConfidence] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [isMockMode, setIsMockMode] = useState(true);
  const [isStable, setIsStable] = useState(false);

  const pitchyRef = useRef<PitchyModule['default'] | null>(null);
  const subscriptionRef = useRef<{ remove: () => void } | null>(null);
  const candidateNoteRef = useRef<string | null>(null);
  const candidateStartedAtRef = useRef<number | null>(null);

  const resetStability = useCallback(() => {
    candidateNoteRef.current = null;
    candidateStartedAtRef.current = null;
    setConfidence(0);
    setIsStable(false);
  }, []);

  const stopListening = useCallback(async () => {
    subscriptionRef.current?.remove();
    subscriptionRef.current = null;

    if (pitchyRef.current) {
      try {
        await pitchyRef.current.stop();
      } catch {
        // The native module may already be stopped during reloads.
      }
    }

    setIsListening(false);
    resetStability();
  }, [resetStability]);

  const handleRealPitch = useCallback((pitch: number) => {
    setFrequency(Number.isFinite(pitch) && pitch > MIN_REAL_FREQUENCY ? pitch : null);

    if (!Number.isFinite(pitch) || pitch <= MIN_REAL_FREQUENCY || !isFrequencyInBeginnerRange(pitch)) {
      resetStability();
      return;
    }

    const noteName = frequencyToNoteName(pitch);

    if (!noteName) {
      resetStability();
      return;
    }

    const now = Date.now();

    if (candidateNoteRef.current !== noteName) {
      candidateNoteRef.current = noteName;
      candidateStartedAtRef.current = now;
      setDetectedNote(null);
      setConfidence(0.25);
      setIsStable(false);
      return;
    }

    const stableDuration = now - (candidateStartedAtRef.current ?? now);
    const derivedConfidence = Math.min(stableDuration / MIN_STABLE_DURATION_MS, 1);

    setConfidence(derivedConfidence);

    if (stableDuration >= MIN_STABLE_DURATION_MS) {
      setDetectedNote(noteName);
      setIsStable(true);
    }
  }, [resetStability]);

  const startListening = useCallback(async () => {
    setIsListening(true);
    setError(null);
    resetStability();

    if (isMockMode) {
      return;
    }

    if (!NativeModules.Pitchy) {
      setIsListening(false);
      setError('Real microphone mode requires an Android/iOS development build. Expo Go can use mock mode.');
      return;
    }

    const currentPermission = await getRecordingPermissionsAsync();
    const permission = currentPermission.granted
      ? currentPermission
      : await requestRecordingPermissionsAsync();

    if (!permission.granted) {
      setIsListening(false);
      setError('Microphone permission was not granted.');
      return;
    }

    try {
      const pitchyModule = (await import('react-native-pitchy')) as PitchyModule;
      const pitchy = pitchyModule.default;

      pitchy.init({
        algorithm: 'ACF2+',
        bufferSize: 4096,
        minVolume: -55,
      });

      subscriptionRef.current?.remove();
      subscriptionRef.current = pitchy.addListener(({ pitch }) => handleRealPitch(pitch));
      await pitchy.start();
      pitchyRef.current = pitchy;
    } catch (caughtError) {
      setIsListening(false);
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : 'Real pitch detection could not start. Use a development build with react-native-pitchy installed.',
      );
    }
  }, [handleRealPitch, isMockMode, resetStability]);

  const toggleMockMode = useCallback(() => {
    void stopListening();
    setIsMockMode((currentMode) => !currentMode);
    setFrequency(null);
    setDetectedNote(null);
    setError(null);
  }, [stopListening]);

  const mockDetectNote = useCallback((noteName: string) => {
    const mockFrequency = getFrequencyForNote(noteName);

    setDetectedNote(noteName);
    setFrequency(mockFrequency);
    setConfidence(mockFrequency === null ? 0 : 0.92);
    setIsStable(mockFrequency !== null);
  }, []);

  useEffect(() => {
    return () => {
      subscriptionRef.current?.remove();
      if (pitchyRef.current) {
        void pitchyRef.current.stop();
      }
    };
  }, []);

  return {
    isListening,
    frequency,
    detectedNote,
    confidence,
    error,
    isMockMode,
    isStable,
    startListening,
    stopListening,
    toggleMockMode,
    mockDetectNote,
  };
}
