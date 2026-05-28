const A4_FREQUENCY = 440;
const A4_MIDI = 69;
const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const DEFAULT_CENTS_TOLERANCE = 50;
const BEGINNER_LOW_NOTE = 'C3';
const BEGINNER_HIGH_NOTE = 'C6';

export function frequencyToMidiNumber(frequency: number): number {
  return Math.round(12 * Math.log2(frequency / A4_FREQUENCY) + A4_MIDI);
}

export function midiNumberToNoteName(midi: number): string {
  const noteIndex = ((midi % 12) + 12) % 12;
  const octave = Math.floor(midi / 12) - 1;
  return `${NOTE_NAMES[noteIndex]}${octave}`;
}

export function frequencyToNoteName(frequency: number): string | null {
  if (!Number.isFinite(frequency) || frequency <= 0) {
    return null;
  }

  return midiNumberToNoteName(frequencyToMidiNumber(frequency));
}

export function getFrequencyForNote(noteName: string): number | null {
  const midi = noteNameToMidiNumber(noteName);

  if (midi === null) {
    return null;
  }

  return A4_FREQUENCY * 2 ** ((midi - A4_MIDI) / 12);
}

type NoteMatchOptions = {
  centsTolerance?: number;
};

export function isNoteMatch(
  expectedNote: string,
  detectedNote: string | null,
  options: NoteMatchOptions = {},
): boolean {
  if (!detectedNote) {
    return false;
  }

  if (normalizeNoteName(expectedNote) === normalizeNoteName(detectedNote)) {
    return true;
  }

  const expectedFrequency = getFrequencyForNote(expectedNote);
  const detectedFrequency = getFrequencyForNote(detectedNote);

  if (expectedFrequency === null || detectedFrequency === null) {
    return false;
  }

  const centsTolerance = options.centsTolerance ?? DEFAULT_CENTS_TOLERANCE;
  return Math.abs(getCentsDifference(expectedFrequency, detectedFrequency)) <= centsTolerance;
}

export function isFrequencyInBeginnerRange(frequency: number): boolean {
  const low = getFrequencyForNote(BEGINNER_LOW_NOTE);
  const high = getFrequencyForNote(BEGINNER_HIGH_NOTE);

  if (low === null || high === null) {
    return false;
  }

  return frequency >= low && frequency <= high;
}

export function getCentsDifference(expectedFrequency: number, detectedFrequency: number): number {
  return 1200 * Math.log2(detectedFrequency / expectedFrequency);
}

export function noteNameToMidiNumber(noteName: string): number | null {
  const match = noteName.trim().toUpperCase().match(/^([A-G])(#|B)?(-?\d+)$/);

  if (!match) {
    return null;
  }

  const [, letter, accidental = '', octaveText] = match;
  const normalizedNote = `${letter}${accidental === 'B' ? 'b' : accidental}`;
  const noteIndex = getNoteIndex(normalizedNote);

  if (noteIndex === null) {
    return null;
  }

  return (Number(octaveText) + 1) * 12 + noteIndex;
}

function normalizeNoteName(noteName: string): string | null {
  const midi = noteNameToMidiNumber(noteName);
  return midi === null ? null : midiNumberToNoteName(midi);
}

function getNoteIndex(note: string): number | null {
  const flatMap: Record<string, number> = {
    Db: 1,
    Eb: 3,
    Gb: 6,
    Ab: 8,
    Bb: 10,
  };

  if (note in flatMap) {
    return flatMap[note];
  }

  const sharpIndex = NOTE_NAMES.indexOf(note);
  return sharpIndex >= 0 ? sharpIndex : null;
}
