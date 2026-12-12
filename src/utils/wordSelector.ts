import { WORDS } from "../data/words";
import type { DifficultySetting, GameWord } from "../types/game";

export function eligibleWords(
  difficulty: DifficultySetting,
  usedIds: readonly string[],
): GameWord[] {
  const used = new Set(usedIds);
  return WORDS.filter(
    (entry) => !used.has(entry.id) && (difficulty === "all" || entry.difficulty === difficulty),
  );
}

/** Uniform among remaining words so larger categories are not under-picked. */
export function selectRandomWord(
  difficulty: DifficultySetting,
  usedIds: readonly string[],
): GameWord | null {
  const pool = eligibleWords(difficulty, usedIds);
  if (pool.length === 0) return null;
  const index = Math.floor(Math.random() * pool.length);
  return pool[index] ?? null;
}
