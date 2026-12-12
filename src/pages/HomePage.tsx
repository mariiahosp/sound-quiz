import { Volume2 } from "lucide-react";
import type { DifficultySetting, TimerSetting } from "../types/game";
import { Button } from "../components/Button";
import { OptionGroup } from "../components/OptionGroup";

const DIFFICULTIES: readonly { value: DifficultySetting; label: string }[] = [
  { value: "easy", label: "Легкая" },
  { value: "medium", label: "Средняя" },
  { value: "hard", label: "Сложная" },
  { value: "all", label: "Все уровни" },
];

const TIMERS: readonly { value: TimerSetting; label: string }[] = [
  { value: 30, label: "30 секунд" },
  { value: 45, label: "45 секунд" },
  { value: 60, label: "60 секунд" },
  { value: null, label: "Без таймера" },
];

interface HomePageProps {
  difficulty: DifficultySetting;
  timerSetting: TimerSetting;
  onDifficulty: (value: DifficultySetting) => void;
  onTimer: (value: TimerSetting) => void;
  onStart: () => void;
}

export function HomePage({ difficulty, timerSetting, onDifficulty, onTimer, onStart }: HomePageProps) {
  return (
    <section className="screen">
      <div className="mark" aria-hidden="true">
        <Volume2 size={34} />
      </div>
      <h1>Sound It!</h1>
      <p className="lede">
        Объясни секретное слово только звуками. Нельзя говорить слова, показывать жестами и
        использовать предметы.
      </p>
      <ul className="rules">
        <li>Только звуки и голос</li>
        <li>Один телефон на всех</li>
        <li>Слово скрыто до открытия</li>
      </ul>
      <OptionGroup label="Сложность" value={difficulty} options={DIFFICULTIES} onChange={onDifficulty} />
      <OptionGroup label="Длительность раунда" value={timerSetting} options={TIMERS} onChange={onTimer} />
      <Button onClick={onStart}>Начать игру</Button>
    </section>
  );
}
