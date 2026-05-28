import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

type PianoKeyProps = {
  noteName: string;
  type: 'white' | 'black';
  isTarget: boolean;
  isCorrect: boolean;
  isWrong: boolean;
  left?: `${number}%`;
  onPress?: (noteName: string) => void;
};

export function PianoKey({
  noteName,
  type,
  isTarget,
  isCorrect,
  isWrong,
  left,
  onPress,
}: PianoKeyProps) {
  const isBlack = type === 'black';

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => onPress?.(noteName)}
      style={[
        isBlack ? styles.blackKey : styles.whiteKey,
        left ? { left } : null,
        isTarget && (isBlack ? styles.targetBlack : styles.targetWhite),
        isCorrect && styles.correct,
        isWrong && styles.wrong,
      ]}
    >
      <Text style={[isBlack ? styles.blackLabel : styles.whiteLabel, (isTarget || isCorrect || isWrong) && styles.activeLabel]}>
        {noteName.replace(/\d/g, '')}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  whiteKey: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderColor: '#CAD2DE',
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    height: '100%',
    justifyContent: 'flex-end',
    marginHorizontal: 1,
    paddingBottom: spacing.sm,
  },
  blackKey: {
    alignItems: 'center',
    backgroundColor: '#111827',
    borderBottomLeftRadius: 7,
    borderBottomRightRadius: 7,
    height: '62%',
    justifyContent: 'flex-end',
    paddingBottom: spacing.xs,
    position: 'absolute',
    top: 0,
    width: '7.4%',
    zIndex: 4,
  },
  targetWhite: {
    backgroundColor: colors.primary,
  },
  targetBlack: {
    backgroundColor: colors.primaryDark,
  },
  correct: {
    backgroundColor: colors.success,
  },
  wrong: {
    backgroundColor: '#F97316',
  },
  whiteLabel: {
    color: colors.text,
    fontSize: typography.small,
    fontWeight: '900',
  },
  blackLabel: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '900',
  },
  activeLabel: {
    color: colors.white,
  },
});
