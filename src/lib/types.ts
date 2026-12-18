export type AgeGroup = "7-9" | "10-12" | "13-17" | "18+";

export type Signals = Record<string, number>;

export interface GameResult {
  id: string;
  signals: Signals; // values 0..100
  notes: string[];
  raw?: Record<string, unknown>;
  durationMs?: number;
}

export interface Observation {
  game: string;
  tags: string[];
  text: string;
  at: string;
}

export interface Setup {
  name: string;
  birthDate: string; // YYYY-MM-DD
  mode: "self" | "session";
  clientCode?: string;
  nonVerbal: boolean;
  games: string[];
  sessionNote?: string;
}

export interface GameProps {
  age: AgeGroup;
  onComplete: (r: GameResult) => void;
}

export interface AssessmentInput {
  name: string;
  birthDate: string;
  mode: "self" | "session";
  clientCode?: string;
  nonVerbal: boolean;
  results: GameResult[];
  observations: Observation[];
  sessionNote?: string;
}
