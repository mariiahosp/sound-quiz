import { findWord } from "../data/words";
import type { DifficultySetting, GameSession, TimerSetting } from "../types/game";
import { selectRandomWord } from "./wordSelector";

export function defaultSession(): GameSession {
  return {
    phase: "home",
    active: false,
    difficulty: "all",
    timerSetting: 45,
    currentWordId: null,
    usedWordIds: [],
    roundsPlayed: 0,
    guessed: 0,
    skipped: 0,
    timedOut: 0,
    remainingSeconds: null,
    roundResolved: false,
  };
}

export function createNewSession(
  difficulty: DifficultySetting,
  timerSetting: TimerSetting,
): GameSession {
  const word = selectRandomWord(difficulty, []);
  if (!word) {
    return {
      ...defaultSession(),
      phase: "exhausted",
      active: true,
      difficulty,
      timerSetting,
    };
  }

  return {
    ...defaultSession(),
    phase: "privacy",
    active: true,
    difficulty,
    timerSetting,
    currentWordId: word.id,
    usedWordIds: [word.id],
  };
}

export function advanceSession(session: GameSession): GameSession {
  const next = selectRandomWord(session.difficulty, session.usedWordIds);
  if (!next) {
    return {
      ...session,
      phase: "exhausted",
      active: true,
      currentWordId: null,
      remainingSeconds: null,
    };
  }

  return {
    ...session,
    phase: "privacy",
    active: true,
    currentWordId: next.id,
    usedWordIds: [...session.usedWordIds, next.id],
    remainingSeconds: null,
    roundResolved: false,
  };
}

export function readySession(session: GameSession): GameSession {
  if (session.phase !== "privacy") return session;

  let current = session;
  if (!current.currentWordId || !findWord(current.currentWordId)) {
    current = advanceSession({ ...current, currentWordId: null });
    if (current.phase !== "privacy") return current;
  }

  return { ...current, phase: "playing" };
}

function withTimeout(session: GameSession): GameSession {
  if (session.roundResolved) {
    return { ...session, phase: "timeout", remainingSeconds: 0 };
  }
  return {
    ...session,
    phase: "timeout",
    remainingSeconds: 0,
    roundResolved: true,
    roundsPlayed: session.roundsPlayed + 1,
    timedOut: session.timedOut + 1,
  };
}

export function revealSession(session: GameSession): GameSession {
  if (session.phase !== "playing") return session;
  if (session.timerSetting === null) {
    return { ...session, phase: "revealed", remainingSeconds: null };
  }

  const remaining =
    session.remainingSeconds === null ? session.timerSetting : session.remainingSeconds;
  if (remaining <= 0) return withTimeout(session);
  return { ...session, phase: "revealed", remainingSeconds: remaining };
}

export function applyTimerTick(session: GameSession, seconds: number): GameSession {
  if (session.phase !== "revealed" || session.timerSetting === null) return session;
  if (session.remainingSeconds === seconds) return session;
  if (seconds > 0) return { ...session, remainingSeconds: seconds };
  return withTimeout(session);
}

function resolveRound(session: GameSession, outcome: "guessed" | "skipped"): GameSession {
  if (session.phase !== "revealed" || session.roundResolved) return session;
  return advanceSession({
    ...session,
    roundResolved: true,
    roundsPlayed: session.roundsPlayed + 1,
    guessed: session.guessed + (outcome === "guessed" ? 1 : 0),
    skipped: session.skipped + (outcome === "skipped" ? 1 : 0),
  });
}

export function guessSession(session: GameSession): GameSession {
  return resolveRound(session, "guessed");
}

export function skipSession(session: GameSession): GameSession {
  return resolveRound(session, "skipped");
}

export function nextRoundSession(session: GameSession): GameSession {
  if (session.phase === "timeout") return advanceSession(session);
  if (session.phase === "revealed" && !findWord(session.currentWordId)) return advanceSession(session);
  return session;
}

export function endSession(session: GameSession): GameSession {
  if (session.phase === "home" || session.phase === "results") return session;
  return {
    ...session,
    phase: "results",
    active: true,
    currentWordId: null,
    remainingSeconds: null,
  };
}

export function resetToHome(session: GameSession): GameSession {
  return {
    ...defaultSession(),
    difficulty: session.difficulty,
    timerSetting: session.timerSetting,
  };
}

export function withDifficulty(session: GameSession, difficulty: DifficultySetting): GameSession {
  if (session.phase !== "home") return session;
  return { ...session, difficulty };
}

export function withTimer(session: GameSession, timerSetting: TimerSetting): GameSession {
  if (session.phase !== "home") return session;
  return { ...session, timerSetting };
}
