import { StyleSheet, Text, View } from 'react-native';

import { LessonNote } from '../features/practice/practice.types';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

type LessonStripProps = {
  lesson: LessonNote[];
  currentIndex: number;
};

export function LessonStrip({ lesson, currentIndex }: LessonStripProps) {
  return (
    <View style={styles.container}>
      {lesson.map((note, index) => {
        const isDone = index < currentIndex;
        const isCurrent = index === currentIndex;

        return (
          <View
            key={note.id}
            style={[
              styles.step,
              isDone && styles.doneStep,
              isCurrent && styles.currentStep,
            ]}
          >
            <Text
              style={[
                styles.stepText,
                isDone && styles.doneText,
                isCurrent && styles.currentText,
              ]}
            >
              {note.noteName}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'center',
    width: '100%',
  },
  step: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 14,
    borderWidth: 2,
    flex: 1,
    minHeight: 42,
    justifyContent: 'center',
  },
  currentStep: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  doneStep: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
  stepText: {
    color: colors.textMuted,
    fontSize: typography.body,
    fontWeight: '900',
  },
  currentText: {
    color: colors.white,
  },
  doneText: {
    color: colors.white,
  },
});
