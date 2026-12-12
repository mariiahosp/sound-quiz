import { findWord } from "../data/words";
import type { DifficultySetting, GamePhase, GameSession, TimerSetting } from "../types/game";
import { defaultSession } from "./gameLogic";
import { selectRandomWord } from "./wordSelector";

const STORAGE_KEY = "sound-it-session";
const STORAGE_VERSION = 1;

const PHASES: readonly GamePhase[] = [
  "home",
  "privacy",
  "playing",
  "revealed",
  "timeout",
  "results",
  "exhausted",
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isDifficultySetting(value: unknown): value is DifficultySetting {
  return value === "easy" || value === "medium" || value === "hard" || value === "all";
}

function isTimerSetting(value: unknown): value is TimerSetting {
  return value === 30 || value === 45 || value === 60 || value === null;
}

function isPhase(value: unknown): value is GamePhase {
  return typeof value === "string" && PHASES.some((phase) => phase === value);
}

function nonNegativeInt(value: unknown): number | null {
  if (typeof value !== "number" || !Number.isInteger(value) || value < 0) return null;
  return value;
}

function stringList(value: unknown): string[] | null {
  if (!Array.isArray(value) || !value.every((item) => typeof item === "string")) return null;
  const seen = new Set<string>();
  const unique: string[] = [];
  for (const item of value) {
    if (seen.has(item)) continue;
    seen.add(item);
    unique.push(item);
  }
  return unique;
}

export function parseSession(value: unknown): GameSession | null {
  if (!isRecord(value) || value.version !== STORAGE_VERSION) return null;
  if (!isPhase(value.phase) || typeof value.active !== "boolean") return null;
  if (!isDifficultySetting(value.difficulty) || !isTimerSetting(value.timerSetting)) return null;
  if (value.currentWordId !== null && typeof value.currentWordId !== "string") return null;
  if (typeof value.roundResolved !== "boolean") return null;

  const usedWordIds = stringList(value.usedWordIds);
  const roundsPlayed = nonNegativeInt(value.roundsPlayed);
  const guessed = nonNegativeInt(value.guessed);
  const skipped = nonNegativeInt(value.skipped);
  const timedOut = nonNegativeInt(value.timedOut);
  if (
    usedWordIds === null ||
    roundsPlayed === null ||
    guessed === null ||
    skipped === null ||
    timedOut === null
  ) {
    return null;
  }

  let remainingSeconds: number | null = null;
  if (value.remainingSeconds !== null) {
    if (typeof value.remainingSeconds !== "number" || !Number.isFinite(value.remainingSeconds)) {
      return null;
    }
    remainingSeconds = Math.max(0, Math.floor(value.remainingSeconds));
  }

  return {
    phase: value.phase,
    active: value.active,
    difficulty: value.difficulty,
    timerSetting: value.timerSetting,
    currentWordId: value.currentWordId,
    usedWordIds,
    roundsPlayed,
    guessed,
    skipped,
    timedOut,
    remainingSeconds,
    roundResolved: value.roundResolved,
    repeatingWord: value.repeatingWord === true,
  };
}

export function normalizeRestored(session: GameSession): GameSession {
  const usedWordIds = session.usedWordIds.filter((id) => findWord(id) !== null);
  const settings = {
    difficulty: session.difficulty,
    timerSetting: session.timerSetting,
  };

  if (!session.active || session.phase === "home") {
    return { ...defaultSession(), ...settings };
  }

  if (session.phase === "results") {
    return {
      ...session,
      ...settings,
      phase: "results",
      active: true,
      currentWordId: null,
      remainingSeconds: null,
      usedWordIds,
    };
  }

  if (session.phase === "exhausted") {
    return {
      ...session,
      ...settings,
      phase: "exhausted",
      active: true,
      currentWordId: null,
      remainingSeconds: null,
      usedWordIds,
    };
  }

  let remainingSeconds = session.timerSetting === null ? null : session.remainingSeconds;
  if (remainingSeconds !== null && session.timerSetting !== null) {
    remainingSeconds = Math.min(remainingSeconds, session.timerSetting);
  }

  let currentWordId =
    session.currentWordId !== null && findWord(session.currentWordId) ? session.currentWordId : null;
  let nextUsed = usedWordIds;
  let repeatingWord = session.repeatingWord;
  if (currentWordId && !nextUsed.includes(currentWordId)) {
    nextUsed = [...nextUsed, currentWordId];
  }

  if (!currentWordId) {
    const picked = selectRandomWord(session.difficulty, nextUsed);
    if (!picked) {
      return {
        ...session,
        ...settings,
        phase: "exhausted",
        active: true,
        currentWordId: null,
        remainingSeconds: null,
        usedWordIds: nextUsed,
        repeatingWord: false,
      };
    }
    currentWordId = picked.id;
    nextUsed = [...nextUsed, picked.id];
    remainingSeconds = null;
    repeatingWord = false;
  }

  return {
    ...session,
    ...settings,
    phase: "privacy",
    active: true,
    currentWordId,
    usedWordIds: nextUsed,
    remainingSeconds,
    repeatingWord,
  };
}

export function loadSession(): GameSession {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultSession();
    const parsed = parseSession(JSON.parse(raw) as unknown);
    if (!parsed) return defaultSession();
    return normalizeRestored(parsed);
  } catch {
    return defaultSession();
  }
}

export function saveSession(session: GameSession): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: STORAGE_VERSION, ...session }));
  } catch {
    // Private mode or a full quota should not stop the current game.
  }
}
