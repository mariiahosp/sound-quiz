import type { GameSession } from "../types/game";

interface StatsListProps {
  session: Pick<GameSession, "roundsPlayed" | "guessed" | "skipped" | "timedOut">;
}

const LABELS = [
  ["roundsPlayed", "Раундов"],
  ["guessed", "Угадано"],
  ["skipped", "Пропущено"],
  ["timedOut", "Время вышло"],
] as const;

export function StatsList({ session }: StatsListProps) {
  return (
    <dl className="stats">
      {LABELS.map(([key, label]) => (
        <div key={key} className="stat">
          <dt>{label}</dt>
          <dd>{session[key]}</dd>
        </div>
      ))}
    </dl>
  );
}
