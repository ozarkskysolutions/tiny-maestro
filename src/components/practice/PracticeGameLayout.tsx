import { Animated, StyleSheet, Text, View } from 'react-native';

import { PracticeNote } from '../../features/practice/practice.types';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { AppButton } from '../AppButton';
import { LessonTimeline } from './LessonTimeline';
import { PianoKeyboard } from './PianoKeyboard';
import { ScoreHud } from './ScoreHud';
import { StaffTrack } from './StaffTrack';

type PracticeGameLayoutProps = {
  notes: PracticeNote[];
  currentIndex: number;
  score: number;
  streak: number;
  progressLabel: string;
  detectedNote: string | null;
  confidence: number;
  frequency: number | null;
  isListening: boolean;
  isMockMode: boolean;
  isSuccess: boolean;
  error: string | null;
  correctNoteIds: string[];
  lastWrongNote: string | null;
  animation: Animated.Value;
  onStartListening: () => void;
  onStopListening: () => void;
  onToggleMockMode: () => void;
  onMockNote: (noteName: string) => void;
  onBackHome: () => void;
};

export function PracticeGameLayout({
  notes,
  currentIndex,
  score,
  streak,
  progressLabel,
  detectedNote,
  confidence,
  frequency,
  isListening,
  isMockMode,
  isSuccess,
  error,
  correctNoteIds,
  lastWrongNote,
  animation,
  onStartListening,
  onStopListening,
  onToggleMockMode,
  onMockNote,
  onBackHome,
}: PracticeGameLayoutProps) {
  const currentNote = notes[currentIndex] ?? null;
  const lessonNoteIdsByName = notes.reduce<Record<string, string>>((acc, note) => {
    acc[note.noteName] = note.id;
    return acc;
  }, {});

  return (
    <View style={styles.screen}>
      <ScoreHud
        modeLabel={isMockMode ? 'Mock mode' : isListening ? 'Listening' : 'Mic paused'}
        progressLabel={progressLabel}
        score={score}
        streak={streak}
      />

      <View style={styles.main}>
        <StaffTrack
          animation={animation}
          correctNoteIds={correctNoteIds}
          currentIndex={currentIndex}
          notes={notes}
        />
      </View>

      <View style={styles.statusRow}>
        <Text style={styles.targetText}>
          {isSuccess ? 'Great timing!' : `Play ${currentNote?.noteName ?? 'the next key'}`}
        </Text>
        <Text style={styles.signalText}>
          Heard {detectedNote ?? '...'} · {frequency ? `${frequency.toFixed(1)} Hz` : '--'} · {Math.round(confidence * 100)}%
        </Text>
      </View>

      {error && <Text style={styles.error}>{error}</Text>}

      <PianoKeyboard
        correctNoteIds={correctNoteIds}
        detectedNote={detectedNote}
        lastWrongNote={lastWrongNote}
        lessonNoteIdsByName={lessonNoteIdsByName}
        onKeyPress={isMockMode ? onMockNote : undefined}
        targetNote={currentNote?.noteName ?? null}
      />

      <View style={styles.footer}>
        <View style={styles.buttonRow}>
          <View style={styles.buttonSlot}>
            <AppButton label="Start" onPress={onStartListening} />
          </View>
          <View style={styles.buttonSlot}>
            <AppButton label="Stop" onPress={onStopListening} variant="secondary" />
          </View>
          <View style={styles.wideButtonSlot}>
            <AppButton
              label={isMockMode ? 'Real Mic' : 'Mock Mode'}
              onPress={onToggleMockMode}
              variant="secondary"
            />
          </View>
          <View style={styles.buttonSlot}>
            <AppButton label="Home" onPress={onBackHome} variant="secondary" />
          </View>
        </View>
        <LessonTimeline currentIndex={currentIndex} notes={notes} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#EEF2F7',
    flex: 1,
  },
  main: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
  },
  statusRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
  },
  targetText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
  },
  signalText: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '800',
  },
  error: {
    color: '#B42318',
    fontSize: 12,
    fontWeight: '800',
    paddingHorizontal: spacing.lg,
    textAlign: 'center',
  },
  footer: {
    gap: spacing.xs,
    paddingBottom: spacing.sm,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  buttonSlot: {
    flex: 1,
  },
  wideButtonSlot: {
    flex: 1.35,
  },
});
