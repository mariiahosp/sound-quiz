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
import { playCountdownTick, playTimeUp, primeTimerAudio, resetTimerCues } from "../utils/timerSounds";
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

  useEffect(() => {
    if (session.timerSetting === null || session.currentWordId === null) return;

    if (session.phase === "timeout") {
      playTimeUp(session.currentWordId, session.roundsPlayed);
      return;
    }

    if (session.phase !== "revealed" || session.remainingSeconds === null) return;
    if (session.remainingSeconds < 1 || session.remainingSeconds > 5) return;
    playCountdownTick(session.currentWordId, session.roundsPlayed, session.remainingSeconds);
  }, [session.phase, session.remainingSeconds, session.currentWordId, session.roundsPlayed, session.timerSetting]);

  const update = useCallback((recipe: (current: GameSession) => GameSession) => {
    setSession((current) => recipe(current));
  }, []);

  return {
    session,
    setDifficulty: (difficulty: DifficultySetting) => update((current) => withDifficulty(current, difficulty)),
    setTimer: (timerSetting: TimerSetting) => update((current) => withTimer(current, timerSetting)),
    startGame: () => {
      resetTimerCues();
      update((current) => createNewSession(current.difficulty, current.timerSetting));
    },
    confirmReady: () => update(readySession),
    revealWord: () => {
      primeTimerAudio();
      update(revealSession);
    },
    markGuessed: () => update(guessSession),
    markSkipped: () => update(skipSession),
    nextRound: () => update(nextRoundSession),
    abandonWord: () => update(abandonWordSession),
    endGame: () => update(endSession),
    newGame: () => {
      resetTimerCues();
      update(resetToHome);
    },
    restart: () => {
      resetTimerCues();
      update((current) => createNewSession(current.difficulty, current.timerSetting));
    },
  };
}
