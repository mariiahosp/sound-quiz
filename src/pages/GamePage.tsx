import { ArrowRight, Check, Eye, EyeOff, SkipForward } from "lucide-react";
import type { GamePhase, TimerSetting } from "../types/game";
import { Button } from "../components/Button";
import { RoundTimer } from "../components/RoundTimer";

interface GamePageProps {
  phase: Extract<GamePhase, "playing" | "revealed" | "timeout">;
  roundNumber: number;
  category: string | null;
  word: string | null;
  remainingSeconds: number | null;
  timerSetting: TimerSetting;
  onReveal: () => void;
  onGuess: () => void;
  onSkip: () => void;
  onNext: () => void;
  onEnd: () => void;
}

export function GamePage({
  phase,
  roundNumber,
  category,
  word,
  remainingSeconds,
  timerSetting,
  onReveal,
  onGuess,
  onSkip,
  onNext,
  onEnd,
}: GamePageProps) {
  const wordVisible = (phase === "revealed" || phase === "timeout") && word !== null && category !== null;

  return (
    <section className="screen">
      <p className="eyebrow">Раунд {roundNumber}</p>

      {phase === "playing" && (
        <>
          <div className="hidden-card">
            <EyeOff aria-hidden="true" size={36} />
            {category && <p className="category category-preview">{category}</p>}
            <h1>Слово скрыто</h1>
            <p>Категория уже известна. Открой слово, когда будешь готов объяснять.</p>
          </div>
          {timerSetting !== null && <p className="hint">Таймер стартует, когда откроешь слово.</p>}
          <div className="actions">
            <Button onClick={onReveal}>
              <Eye aria-hidden="true" size={22} />
              Открыть слово
            </Button>
            <Button variant="ghost" onClick={onEnd}>
              Завершить игру
            </Button>
          </div>
        </>
      )}

      {wordVisible && (
        <>
          <p className="category">{category}</p>
          <h1 className="secret-word">{word}</h1>
          {phase === "revealed" && timerSetting !== null && remainingSeconds !== null && (
            <RoundTimer seconds={remainingSeconds} />
          )}
          {phase === "revealed" && timerSetting === null && <p className="hint">Без таймера</p>}
          {phase === "timeout" && (
            <p className="banner" role="status">
              Время вышло
            </p>
          )}
          <div className="actions">
            {phase === "revealed" && (
              <>
                <Button onClick={onGuess}>
                  <Check aria-hidden="true" size={22} />
                  Угадал!
                </Button>
                <Button variant="secondary" onClick={onSkip}>
                  <SkipForward aria-hidden="true" size={22} />
                  Пропустить
                </Button>
              </>
            )}
            {phase === "timeout" && (
              <Button onClick={onNext}>
                <ArrowRight aria-hidden="true" size={22} />
                Следующий раунд
              </Button>
            )}
            <Button variant="ghost" onClick={onEnd}>
              Завершить игру
            </Button>
          </div>
        </>
      )}

      {phase !== "playing" && !wordVisible && (
        <div className="actions">
          <p className="lede">Не удалось открыть слово.</p>
          <Button onClick={onNext}>Следующий раунд</Button>
          <Button variant="ghost" onClick={onEnd}>
            Завершить игру
          </Button>
        </div>
      )}
    </section>
  );
}
