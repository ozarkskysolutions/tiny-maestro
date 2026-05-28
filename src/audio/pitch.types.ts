export type PitchDetectionState = {
  isListening: boolean;
  frequency: number | null;
  detectedNote: string | null;
  confidence: number;
  error: string | null;
  isMockMode: boolean;
  isStable: boolean;
  startListening: () => Promise<void>;
  stopListening: () => Promise<void>;
  toggleMockMode: () => void;
  mockDetectNote: (noteName: string) => void;
};
