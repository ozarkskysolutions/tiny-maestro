import { DimensionValue, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

const WHITE_KEYS = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'];
const BLACK_KEYS: { noteName: string; left: DimensionValue }[] = [
  { noteName: 'C#4', left: '8.5%' },
  { noteName: 'D#4', left: '21%' },
  { noteName: 'F#4', left: '46%' },
  { noteName: 'G#4', left: '58.5%' },
  { noteName: 'A#4', left: '71%' },
];

type PianoKeyboardProps = {
  targetNote: string | null;
  detectedNote: string | null;
  completedNotes: string[];
  onKeyPress?: (noteName: string) => void;
};

export function PianoKeyboard({
  targetNote,
  detectedNote,
  completedNotes,
  onKeyPress,
}: PianoKeyboardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.whiteKeyRow}>
        {WHITE_KEYS.map((noteName) => (
          <Pressable
            accessibilityRole="button"
            key={noteName}
            onPress={() => onKeyPress?.(noteName)}
            style={[
              styles.whiteKey,
              completedNotes.includes(noteName) && styles.completedWhiteKey,
              targetNote === noteName && styles.targetWhiteKey,
              detectedNote === noteName && styles.detectedWhiteKey,
            ]}
          >
            <Text
              style={[
                styles.whiteKeyText,
                targetNote === noteName && styles.activeWhiteText,
                detectedNote === noteName && styles.activeWhiteText,
              ]}
            >
              {noteName.replace('4', '').replace('5', '')}
            </Text>
          </Pressable>
        ))}
      </View>

      {BLACK_KEYS.map(({ noteName, left }) => (
        <Pressable
          accessibilityRole="button"
          key={noteName}
          onPress={() => onKeyPress?.(noteName)}
          style={[
            styles.blackKey,
            { left },
            targetNote === noteName && styles.targetBlackKey,
            detectedNote === noteName && styles.detectedBlackKey,
          ]}
        >
          <Text style={styles.blackKeyText}>{noteName.replace('4', '')}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'stretch',
    height: 176,
    marginTop: spacing.sm,
    position: 'relative',
  },
  whiteKeyRow: {
    flexDirection: 'row',
    height: '100%',
  },
  whiteKey: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderColor: '#1F2937',
    borderRadius: 8,
    borderWidth: 1.5,
    flex: 1,
    justifyContent: 'flex-end',
    marginHorizontal: 1,
    paddingBottom: spacing.md,
  },
  completedWhiteKey: {
    backgroundColor: colors.successSoft,
  },
  targetWhiteKey: {
    backgroundColor: colors.primary,
  },
  detectedWhiteKey: {
    backgroundColor: colors.accent,
  },
  whiteKeyText: {
    color: colors.text,
    fontSize: typography.body,
    fontWeight: '900',
  },
  activeWhiteText: {
    color: colors.white,
  },
  blackKey: {
    alignItems: 'center',
    backgroundColor: '#111827',
    borderBottomLeftRadius: 7,
    borderBottomRightRadius: 7,
    height: 102,
    justifyContent: 'flex-end',
    paddingBottom: spacing.sm,
    position: 'absolute',
    top: 0,
    width: '9%',
    zIndex: 2,
  },
  targetBlackKey: {
    backgroundColor: colors.primaryDark,
  },
  detectedBlackKey: {
    backgroundColor: '#B7791F',
  },
  blackKeyText: {
    color: colors.white,
    fontSize: typography.small,
    fontWeight: '900',
  },
});
