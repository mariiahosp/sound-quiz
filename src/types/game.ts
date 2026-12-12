export type Difficulty = "easy" | "medium" | "hard";

export type DifficultySetting = Difficulty | "all";

export type TimerSetting = 30 | 45 | 60 | null;

export type GamePhase =
  | "home"
  | "privacy"
  | "playing"
  | "revealed"
  | "timeout"
  | "results"
  | "exhausted";

export interface GameWord {
  id: string;
  category: string;
  word: string;
  difficulty: Difficulty;
}

export interface GameSession {
  phase: GamePhase;
  active: boolean;
  difficulty: DifficultySetting;
  timerSetting: TimerSetting;
  currentWordId: string | null;
  usedWordIds: string[];
  roundsPlayed: number;
  guessed: number;
  skipped: number;
  timedOut: number;
  remainingSeconds: number | null;
  roundResolved: boolean;
  /** True when the next player must explain the word the previous player did not get guessed. */
  repeatingWord: boolean;
}
