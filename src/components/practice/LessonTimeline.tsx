import { StyleSheet, View } from 'react-native';

import { PracticeNote } from '../../features/practice/practice.types';
import { colors } from '../../theme/colors';

type LessonTimelineProps = {
  notes: PracticeNote[];
  currentIndex: number;
};

export function LessonTimeline({ notes, currentIndex }: LessonTimelineProps) {
  const totalMs = notes.reduce(
    (max, note) => Math.max(max, note.startTimeMs + note.durationMs),
    1,
  );

  return (
    <View style={styles.container}>
      {notes.map((note, index) => (
        <View
          key={note.id}
          style={[
            styles.segment,
            {
              backgroundColor: note.color,
              left: `${(note.startTimeMs / totalMs) * 100}%`,
              width: `${(note.durationMs / totalMs) * 100}%`,
            },
            index < currentIndex && styles.completed,
          ]}
        />
      ))}
      <View style={[styles.indicator, { left: `${(currentIndex / Math.max(notes.length, 1)) * 100}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#111827',
    borderRadius: 10,
    height: 18,
    marginHorizontal: 96,
    overflow: 'hidden',
    position: 'relative',
  },
  segment: {
    borderRadius: 8,
    bottom: 5,
    height: 4,
    opacity: 0.95,
    position: 'absolute',
  },
  completed: {
    backgroundColor: colors.success,
    height: 6,
  },
  indicator: {
    backgroundColor: '#FDE047',
    bottom: 0,
    position: 'absolute',
    top: 0,
    width: 3,
  },
});
