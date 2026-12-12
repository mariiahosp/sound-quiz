import { Timer } from "lucide-react";

function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${minutes}:${rest.toString().padStart(2, "0")}`;
}

export function RoundTimer({ seconds }: { seconds: number }) {
  const urgent = seconds > 0 && seconds <= 10;
  return (
    <div
      className={urgent ? "timer timer-urgent" : "timer"}
      role="timer"
      aria-label={urgent ? `Последние секунды, осталось ${seconds}` : `Осталось ${seconds} секунд`}
    >
      <Timer aria-hidden="true" size={22} />
      <span className="timer-value">{formatTime(seconds)}</span>
      {urgent && <span className="timer-note">Последние секунды</span>}
    </div>
  );
}
