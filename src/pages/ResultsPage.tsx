import { PartyPopper } from "lucide-react";
import type { GameSession } from "../types/game";
import { Button } from "../components/Button";
import { StatsList } from "../components/StatsList";

interface ResultsPageProps {
  session: GameSession;
  onNewGame: () => void;
}

export function ResultsPage({ session, onNewGame }: ResultsPageProps) {
  return (
    <section className="screen">
      <div className="mark" aria-hidden="true">
        <PartyPopper size={34} />
      </div>
      <h1>Итоги игры</h1>
      <p className="lede">Вот как прошла эта партия.</p>
      <StatsList session={session} />
      <Button onClick={onNewGame}>Новая игра</Button>
    </section>
  );
}
