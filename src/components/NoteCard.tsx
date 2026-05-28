import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

type NoteCardProps = {
  prompt: string;
  noteName: string;
};

export function NoteCard({ prompt, noteName }: NoteCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.prompt}>{prompt}</Text>
      <Text style={styles.note}>{noteName}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 28,
    borderWidth: 2,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxl,
    width: '100%',
  },
  prompt: {
    color: colors.textMuted,
    fontSize: typography.subheading,
    fontWeight: '700',
  },
  note: {
    color: colors.text,
    fontSize: 88,
    fontWeight: '900',
    marginTop: spacing.sm,
  },
});
