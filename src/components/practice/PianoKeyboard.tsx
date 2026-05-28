import { StyleSheet, View } from 'react-native';

import { spacing } from '../../theme/spacing';
import { PianoKey } from './PianoKey';

const WHITE_KEYS = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'];
const BLACK_KEYS: { noteName: string; left: `${number}%` }[] = [
  { noteName: 'C#4', left: '9.2%' },
  { noteName: 'D#4', left: '21.7%' },
  { noteName: 'F#4', left: '46.7%' },
  { noteName: 'G#4', left: '59.2%' },
  { noteName: 'A#4', left: '71.7%' },
];

type PianoKeyboardProps = {
  targetNote: string | null;
  detectedNote: string | null;
  lastWrongNote: string | null;
  correctNoteIds: string[];
  lessonNoteIdsByName: Record<string, string>;
  onKeyPress?: (noteName: string) => void;
};

export function PianoKeyboard({
  targetNote,
  detectedNote,
  lastWrongNote,
  correctNoteIds,
  lessonNoteIdsByName,
  onKeyPress,
}: PianoKeyboardProps) {
  const isCorrectNote = (noteName: string) => {
    const noteId = lessonNoteIdsByName[noteName];
    return Boolean(noteId && correctNoteIds.includes(noteId));
  };

  return (
    <View style={styles.container}>
      <View style={styles.whiteRow}>
        {WHITE_KEYS.map((noteName) => (
          <PianoKey
            isCorrect={isCorrectNote(noteName) || detectedNote === noteName}
            isTarget={targetNote === noteName}
            isWrong={lastWrongNote === noteName}
            key={noteName}
            noteName={noteName}
            onPress={onKeyPress}
            type="white"
          />
        ))}
      </View>
      {BLACK_KEYS.map(({ noteName, left }) => (
        <PianoKey
          isCorrect={detectedNote === noteName}
          isTarget={targetNote === noteName}
          isWrong={lastWrongNote === noteName}
          key={noteName}
          left={left}
          noteName={noteName}
          onPress={onKeyPress}
          type="black"
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 102,
    marginHorizontal: spacing.md,
    marginTop: spacing.xs,
    position: 'relative',
  },
  whiteRow: {
    flexDirection: 'row',
    height: '100%',
  },
});
