import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

type ScoreHudProps = {
  score: number;
  streak: number;
  progressLabel: string;
  modeLabel: string;
};

export function ScoreHud({ score, streak, progressLabel, modeLabel }: ScoreHudProps) {
  return (
    <View style={styles.container}>
      <View style={styles.side}>
        <Text style={styles.big}>{Math.max(streak, 1)}x</Text>
        <Text style={styles.small}>streak</Text>
      </View>
      <View style={styles.center}>
        <Text style={styles.title}>Tiny Maestro Practice</Text>
        <Text style={styles.subtitle}>{progressLabel} · {modeLabel}</Text>
      </View>
      <View style={[styles.side, styles.right]}>
        <Text style={styles.big}>{score}</Text>
        <Text style={styles.small}>score</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 54,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
  side: {
    minWidth: 96,
  },
  right: {
    alignItems: 'flex-end',
  },
  center: {
    alignItems: 'center',
    flex: 1,
  },
  big: {
    color: colors.text,
    fontSize: typography.heading,
    fontWeight: '900',
  },
  small: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  title: {
    color: colors.text,
    fontSize: typography.subheading,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: typography.small,
    fontWeight: '800',
    marginTop: 2,
  },
});
