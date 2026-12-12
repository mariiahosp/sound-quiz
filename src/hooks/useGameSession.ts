import { useCallback, useEffect, useState } from "react";
import type { DifficultySetting, GameSession, TimerSetting } from "../types/game";
import {
  applyTimerTick,
  abandonWordSession,
  createNewSession,
  endSession,
  guessSession,
  nextRoundSession,
  readySession,
  resetToHome,
  revealSession,
  skipSession,
  withDifficulty,
  withTimer,
} from "../utils/gameLogic";
import { loadSession, saveSession } from "../utils/storage";
import { useCountdown } from "./useTimer";

export function useGameSession() {
  const [session, setSession] = useState<GameSession>(() => loadSession());

  useEffect(() => {
    saveSession(session);
  }, [session]);

  const onTick = useCallback((seconds: number) => {
    setSession((current) => applyTimerTick(current, seconds));
  }, []);

  useCountdown(
    session.phase === "revealed" && session.timerSetting !== null,
    session.remainingSeconds,
    session.phase === "revealed" ? session.currentWordId : null,
    onTick,
  );

  const update = useCallback((recipe: (current: GameSession) => GameSession) => {
    setSession((current) => recipe(current));
  }, []);

  return {
    session,
    setDifficulty: (difficulty: DifficultySetting) => update((current) => withDifficulty(current, difficulty)),
    setTimer: (timerSetting: TimerSetting) => update((current) => withTimer(current, timerSetting)),
    startGame: () =>
      update((current) => createNewSession(current.difficulty, current.timerSetting)),
    confirmReady: () => update(readySession),
    revealWord: () => update(revealSession),
    markGuessed: () => update(guessSession),
    markSkipped: () => update(skipSession),
    nextRound: () => update(nextRoundSession),
    abandonWord: () => update(abandonWordSession),
    endGame: () => update(endSession),
    newGame: () => update(resetToHome),
    restart: () => update((current) => createNewSession(current.difficulty, current.timerSetting)),
  };
}
