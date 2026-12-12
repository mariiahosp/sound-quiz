import { RotateCcw } from "lucide-react";
import type { GameSession } from "../types/game";
import { Button } from "../components/Button";
import { StatsList } from "../components/StatsList";

interface ExhaustedPageProps {
  session: GameSession;
  onRestart: () => void;
  onHome: () => void;
}

export function ExhaustedPage({ session, onRestart, onHome }: ExhaustedPageProps) {
  return (
    <section className="screen">
      <div className="mark" aria-hidden="true">
        <RotateCcw size={34} />
      </div>
      <h1>Слова закончились</h1>
      <p className="lede">Для выбранной сложности больше нет новых слов в этой игре.</p>
      <StatsList session={session} />
      <div className="actions">
        <Button onClick={onRestart}>Начать заново</Button>
        <Button variant="ghost" onClick={onHome}>
          На главную
        </Button>
      </div>
    </section>
  );
}
