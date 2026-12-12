import { useEffect, useRef } from "react";

/**
 * Counts down from the seconds value at the moment `active` becomes true.
 * Later ticks must not restart the deadline, so `seconds` is read from a ref
 * and intentionally omitted from the effect dependencies.
 */
export function useCountdown(
  active: boolean,
  seconds: number | null,
  roundKey: string | null,
  onSeconds: (next: number) => void,
): void {
  const onSecondsRef = useRef(onSeconds);
  const secondsRef = useRef(seconds);
  onSecondsRef.current = onSeconds;
  secondsRef.current = seconds;

  useEffect(() => {
    if (!active || roundKey === null) return;

    const startSeconds = secondsRef.current;
    if (startSeconds === null || startSeconds <= 0) return;

    const endsAt = Date.now() + startSeconds * 1000;
    const id = window.setInterval(() => {
      const left = Math.max(0, Math.round((endsAt - Date.now()) / 1000));
      onSecondsRef.current(left);
      if (left <= 0) window.clearInterval(id);
    }, 200);

    return () => window.clearInterval(id);
  }, [active, roundKey]);
}
