import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '../components/AppButton';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

type HomeScreenProps = {
  onOpenMicTest: () => void;
  onStartPractice: () => void;
};

export function HomeScreen({ onOpenMicTest, onStartPractice }: HomeScreenProps) {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <View style={styles.hero}>
          <Text style={styles.badge}>Piano practice</Text>
          <Text style={styles.title}>Tiny Maestro</Text>
          <Text style={styles.subtitle}>
            Follow the highlighted piano keys and hear your progress.
          </Text>
        </View>
        <View style={styles.actions}>
          <AppButton label="Start Practice" onPress={onStartPractice} />
          <AppButton label="Mic Test" onPress={onOpenMicTest} variant="secondary" />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.md,
  },
  hero: {
    marginBottom: spacing.xl,
  },
  badge: {
    color: colors.primaryDark,
    fontSize: typography.small,
    fontWeight: '900',
    marginBottom: spacing.md,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.text,
    fontSize: 36,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: typography.body,
    fontWeight: '700',
    lineHeight: 25,
    marginTop: spacing.md,
  },
  actions: {
    gap: spacing.md,
  },
});
