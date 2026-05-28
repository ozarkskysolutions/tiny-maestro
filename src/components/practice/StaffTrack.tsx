import { Animated, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { PracticeNote } from '../../features/practice/practice.types';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { FallingNoteBar } from './FallingNoteBar';
import { Playhead } from './Playhead';

const STAFF_LINE_COUNT = 5;
const LOOP_MS = 9500;
const NOTE_LANE_TOPS: Record<string, number> = {
  C4: 122,
  D4: 108,
  E4: 94,
  F4: 80,
  G4: 66,
};

type StaffTrackProps = {
  notes: PracticeNote[];
  currentIndex: number;
  correctNoteIds: string[];
  animation: Animated.Value;
};

export function StaffTrack({ notes, currentIndex, correctNoteIds, animation }: StaffTrackProps) {
  const { width } = useWindowDimensions();
  const trackWidth = Math.max(width - spacing.lg * 2, 620);

  return (
    <View style={styles.container}>
      <View style={styles.sky}>
        <Text style={styles.clef}>𝄞</Text>
        <View style={styles.staff}>
          {Array.from({ length: STAFF_LINE_COUNT }).map((_, index) => (
            <View key={index} style={styles.staffLine} />
          ))}
        </View>

        {notes.map((note, index) => {
          const startOffset = trackWidth + note.startTimeMs * 0.08;
          const endOffset = -trackWidth * 0.26;
          const translateX = animation.interpolate({
            inputRange: [0, 1],
            outputRange: [startOffset, endOffset],
          });

          return (
            <FallingNoteBar
              isCorrect={correctNoteIds.includes(note.id)}
              isCurrent={index === currentIndex}
              key={note.id}
              laneTop={NOTE_LANE_TOPS[note.noteName] ?? 94}
              note={note}
              trackWidth={trackWidth}
              translateX={translateX}
            />
          );
        })}

        <Playhead />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderColor: '#DDE3EC',
    borderRadius: 22,
    borderWidth: 1,
    flex: 1,
    minHeight: 182,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
  },
  sky: {
    backgroundColor: '#F4F7FB',
    flex: 1,
    overflow: 'hidden',
  },
  clef: {
    color: '#121826',
    fontSize: 78,
    fontWeight: '500',
    left: 20,
    position: 'absolute',
    top: 58,
    zIndex: 3,
  },
  staff: {
    left: 0,
    position: 'absolute',
    right: 0,
    top: 80,
  },
  staffLine: {
    backgroundColor: '#273244',
    height: 2,
    marginBottom: 18,
    opacity: 0.82,
  },
});
