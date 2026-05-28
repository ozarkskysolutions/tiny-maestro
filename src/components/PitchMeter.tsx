import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

type PitchMeterProps = {
  detectedNote: string | null;
  frequency: number | null;
  confidence: number;
  isListening: boolean;
  isStable?: boolean;
  error?: string | null;
};

export function PitchMeter({
  detectedNote,
  frequency,
  confidence,
  isListening,
  isStable = false,
  error = null,
}: PitchMeterProps) {
  return (
    <View style={styles.card}>
      <View style={styles.metric}>
        <Text style={styles.label}>Heard</Text>
        <Text style={styles.value}>{detectedNote ?? '...'}</Text>
      </View>
      <View style={styles.metric}>
        <Text style={styles.label}>Hz</Text>
        <Text style={styles.value}>{frequency ? frequency.toFixed(1) : '--'}</Text>
      </View>
      <View style={styles.metric}>
        <Text style={styles.label}>Stable</Text>
        <Text style={styles.value}>{isStable ? 'Yes' : 'No'}</Text>
      </View>
      <View style={styles.metric}>
        <Text style={styles.label}>Signal</Text>
        <Text style={styles.value}>{Math.round(confidence * 100)}%</Text>
      </View>
      <Text style={styles.status}>{isListening ? 'Listening' : 'Paused'}</Text>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.listening,
    borderRadius: 18,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    justifyContent: 'space-between',
    padding: spacing.md,
    width: '100%',
  },
  metric: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    minHeight: 58,
    minWidth: '22%',
    padding: spacing.sm,
  },
  label: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  value: {
    color: colors.text,
    fontSize: typography.small,
    fontWeight: '900',
    marginTop: spacing.xs,
  },
  status: {
    color: colors.primaryDark,
    fontSize: typography.small,
    fontWeight: '800',
    width: '100%',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  error: {
    color: '#B42318',
    fontSize: typography.small,
    fontWeight: '800',
    lineHeight: 20,
    textAlign: 'center',
    width: '100%',
  },
});
