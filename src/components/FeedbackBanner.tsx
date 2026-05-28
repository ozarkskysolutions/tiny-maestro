import { StyleSheet, Text, View } from 'react-native';

import { PracticeFeedback } from '../features/practice/practice.types';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

type FeedbackBannerProps = {
  feedback: PracticeFeedback;
};

export function FeedbackBanner({ feedback }: FeedbackBannerProps) {
  const isSuccess = feedback === 'success';

  return (
    <View style={[styles.banner, isSuccess ? styles.success : styles.listening]}>
      <Text style={[styles.text, isSuccess ? styles.successText : styles.listeningText]}>
        {isSuccess ? 'Great note!' : 'Play the note when you are ready'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    borderRadius: 20,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    width: '100%',
  },
  listening: {
    backgroundColor: colors.surfaceSoft,
  },
  success: {
    backgroundColor: colors.successSoft,
  },
  text: {
    fontSize: typography.body,
    fontWeight: '900',
    textAlign: 'center',
  },
  listeningText: {
    color: colors.primaryDark,
  },
  successText: {
    color: colors.success,
  },
});
