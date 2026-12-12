import { Smartphone } from "lucide-react";
import { Button } from "./Button";

interface PrivacyScreenProps {
  roundNumber: number;
  onReady: () => void;
  onEnd: () => void;
}

export function PrivacyScreen({ roundNumber, onReady, onEnd }: PrivacyScreenProps) {
  return (
    <section className="screen">
      <div className="mark" aria-hidden="true">
        <Smartphone size={34} />
      </div>
      <p className="eyebrow">Раунд {roundNumber}</p>
      <h1>Передай телефон следующему игроку</h1>
      <p className="lede">Слово скрыто, пока следующий игрок не подтвердит, что готов.</p>
      <div className="actions">
        <Button onClick={onReady}>Я готов / готова</Button>
        <Button variant="ghost" onClick={onEnd}>
          Завершить игру
        </Button>
      </div>
    </section>
  );
}
