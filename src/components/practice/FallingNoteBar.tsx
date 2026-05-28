import { Animated, StyleSheet, Text } from 'react-native';

import { PracticeNote } from '../../features/practice/practice.types';
import { typography } from '../../theme/typography';

type FallingNoteBarProps = {
  note: PracticeNote;
  translateX: Animated.AnimatedInterpolation<string | number>;
  laneTop: number;
  trackWidth: number;
  isCurrent: boolean;
  isCorrect: boolean;
};

export function FallingNoteBar({
  note,
  translateX,
  laneTop,
  trackWidth,
  isCurrent,
  isCorrect,
}: FallingNoteBarProps) {
  const width = Math.max(64, (note.durationMs / 9500) * trackWidth);

  return (
    <Animated.View
      style={[
        styles.bar,
        {
          backgroundColor: isCorrect ? '#31C48D' : note.color,
          top: laneTop,
          transform: [{ translateX }],
          width,
        },
        isCurrent && styles.currentBar,
      ]}
    >
      <Text style={styles.label}>{note.noteName.replace(/\d/g, '')}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  bar: {
    borderRadius: 10,
    height: 22,
    justifyContent: 'center',
    paddingHorizontal: 10,
    position: 'absolute',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
  },
  currentBar: {
    borderColor: '#FFFFFF',
    borderWidth: 2,
  },
  label: {
    color: '#FFFFFF',
    fontSize: typography.small,
    fontWeight: '900',
  },
});
