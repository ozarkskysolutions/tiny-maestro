import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, SafeAreaView, StyleSheet, Text, View } from 'react-native';

import { usePitchDetection } from '../audio/usePitchDetection';
import { isNoteMatch } from '../audio/pitchUtils';
import { AppButton } from '../components/AppButton';
import { PracticeGameLayout } from '../components/practice/PracticeGameLayout';
import { beginnerLesson } from '../features/practice/lessons';
import { getCurrentLessonNote, getProgressLabel, isLessonComplete } from '../features/practice/practiceUtils';
import { PracticeFeedback } from '../features/practice/practice.types';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

const SUCCESS_ADVANCE_DELAY_MS = 650;
const WRONG_FLASH_MS = 500;
const TRACK_LOOP_MS = 9500;

type PracticeScreenProps = {
  onBackHome: () => void;
};

export function PracticeScreen({ onBackHome }: PracticeScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<PracticeFeedback>('listening');
  const [correctNoteIds, setCorrectNoteIds] = useState<string[]>([]);
  const [lastWrongNote, setLastWrongNote] = useState<string | null>(null);
  const advanceTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrongTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const animation = useRef(new Animated.Value(0)).current;
  const pitch = usePitchDetection();

  const currentNote = getCurrentLessonNote(beginnerLesson, currentIndex);
  const complete = isLessonComplete(currentIndex, beginnerLesson.length);
  const progressLabel = getProgressLabel(currentIndex, beginnerLesson.length);
  const lessonNoteNames = useMemo(
    () => new Set(beginnerLesson.map((note) => note.noteName)),
    [],
  );

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(animation, {
        duration: TRACK_LOOP_MS,
        toValue: 1,
        useNativeDriver: true,
      }),
    );

    loop.start();

    return () => loop.stop();
  }, [animation]);

  useEffect(() => {
    if (!currentNote || feedback === 'success' || !pitch.detectedNote) {
      return;
    }

    if (isNoteMatch(currentNote.noteName, pitch.detectedNote)) {
      setFeedback('success');
      setScore((currentScore) => currentScore + 100 + streak * 10);
      setStreak((currentStreak) => currentStreak + 1);
      setCorrectNoteIds((ids) => (ids.includes(currentNote.id) ? ids : [...ids, currentNote.id]));

      advanceTimeout.current = setTimeout(() => {
        setCurrentIndex((index) => index + 1);
        setFeedback('listening');
      }, SUCCESS_ADVANCE_DELAY_MS);
      return;
    }

    if (lessonNoteNames.has(pitch.detectedNote)) {
      setStreak(0);
      setLastWrongNote(pitch.detectedNote);

      if (wrongTimeout.current) {
        clearTimeout(wrongTimeout.current);
      }

      wrongTimeout.current = setTimeout(() => {
        setLastWrongNote(null);
      }, WRONG_FLASH_MS);
    }
  }, [currentNote, feedback, lessonNoteNames, pitch.detectedNote, streak]);

  useEffect(() => {
    return () => {
      void pitch.stopListening();
      if (advanceTimeout.current) {
        clearTimeout(advanceTimeout.current);
      }
      if (wrongTimeout.current) {
        clearTimeout(wrongTimeout.current);
      }
    };
  }, [pitch.stopListening]);

  const restartLesson = () => {
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setFeedback('listening');
    setCorrectNoteIds([]);
    setLastWrongNote(null);
  };

  if (complete) {
    return (
      <SafeAreaView style={styles.completeScreen}>
        <View style={styles.completeCard}>
          <Text style={styles.completeTitle}>Lesson complete!</Text>
          <Text style={styles.completeText}>Score: {score}</Text>
          <View style={styles.completeActions}>
            <AppButton label="Practice Again" onPress={restartLesson} />
            <AppButton label="Back Home" onPress={onBackHome} variant="secondary" />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <PracticeGameLayout
        animation={animation}
        confidence={pitch.confidence}
        correctNoteIds={correctNoteIds}
        currentIndex={currentIndex}
        detectedNote={pitch.detectedNote}
        error={pitch.error}
        frequency={pitch.frequency}
        isListening={pitch.isListening}
        isMockMode={pitch.isMockMode}
        isSuccess={feedback === 'success'}
        lastWrongNote={lastWrongNote}
        notes={beginnerLesson}
        onBackHome={onBackHome}
        onMockNote={pitch.mockDetectNote}
        onStartListening={() => void pitch.startListening()}
        onStopListening={() => void pitch.stopListening()}
        onToggleMockMode={pitch.toggleMockMode}
        progressLabel={progressLabel}
        score={score}
        streak={streak}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#EEF2F7',
    flex: 1,
  },
  completeScreen: {
    alignItems: 'center',
    backgroundColor: colors.successSoft,
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
  },
  completeCard: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 22,
    gap: spacing.md,
    padding: spacing.xl,
    width: '70%',
  },
  completeTitle: {
    color: colors.text,
    fontSize: typography.title,
    fontWeight: '900',
    textAlign: 'center',
  },
  completeText: {
    color: colors.textMuted,
    fontSize: typography.heading,
    fontWeight: '900',
    textAlign: 'center',
  },
  completeActions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
});
