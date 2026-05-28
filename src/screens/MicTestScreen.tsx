import { useMemo } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '../components/AppButton';
import { PitchMeter } from '../components/PitchMeter';
import { usePitchDetection } from '../audio/usePitchDetection';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

type MicTestScreenProps = {
  onBackHome: () => void;
};

export function MicTestScreen({ onBackHome }: MicTestScreenProps) {
  const pitch = usePitchDetection();
  const mockNotes = useMemo(() => ['C4', 'D4', 'E4', 'F4', 'G4'], []);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <View>
          <Text style={styles.title}>Mic Test</Text>
          <Text style={styles.subtitle}>Play one piano note and hold it steady.</Text>
        </View>

        <PitchMeter
          confidence={pitch.confidence}
          detectedNote={pitch.detectedNote}
          error={pitch.error}
          frequency={pitch.frequency}
          isListening={pitch.isListening}
          isStable={pitch.isStable}
        />

        <View style={styles.statusCard}>
          <Text style={styles.statusLabel}>Mode</Text>
          <Text style={styles.statusValue}>{pitch.isMockMode ? 'Mock' : 'Real microphone'}</Text>
          <Text style={styles.statusLabel}>Stable enough for practice</Text>
          <Text style={styles.statusValue}>{pitch.isStable ? 'Yes' : 'Not yet'}</Text>
        </View>

        <View style={styles.controls}>
          <AppButton label="Start Listening" onPress={() => void pitch.startListening()} />
          <AppButton
            label="Stop Listening"
            onPress={() => void pitch.stopListening()}
            variant="secondary"
          />
          <AppButton
            label={pitch.isMockMode ? 'Use Real Mic' : 'Use Mock Mode'}
            onPress={pitch.toggleMockMode}
            variant="secondary"
          />
        </View>

        {pitch.isMockMode && (
          <View style={styles.mockGrid}>
            {mockNotes.map((note) => (
              <View key={note} style={styles.mockButton}>
                <AppButton
                  label={note}
                  onPress={() => pitch.mockDetectNote(note)}
                  variant="secondary"
                />
              </View>
            ))}
          </View>
        )}

        <AppButton label="Back Home" onPress={onBackHome} variant="secondary" />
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
    gap: spacing.lg,
    justifyContent: 'center',
    padding: spacing.lg,
  },
  title: {
    color: colors.text,
    fontSize: typography.title,
    fontWeight: '900',
    textAlign: 'center',
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: typography.body,
    fontWeight: '700',
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  statusCard: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 24,
    borderWidth: 2,
    gap: spacing.xs,
    padding: spacing.lg,
  },
  statusLabel: {
    color: colors.textMuted,
    fontSize: typography.small,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  statusValue: {
    color: colors.text,
    fontSize: typography.body,
    fontWeight: '900',
    marginBottom: spacing.sm,
  },
  controls: {
    gap: spacing.sm,
  },
  mockGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    justifyContent: 'center',
  },
  mockButton: {
    minWidth: 92,
  },
});
