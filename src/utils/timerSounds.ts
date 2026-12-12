const playedCues = new Set<string>();

let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window.AudioContext !== "function") return null;
  if (!audioContext) audioContext = new window.AudioContext();
  return audioContext;
}

/** Call from a click so later timer cues are allowed to play. */
export function primeTimerAudio(): void {
  const context = getAudioContext();
  if (context?.state === "suspended") void context.resume();
}

export function resetTimerCues(): void {
  playedCues.clear();
}

function scheduleTone(
  context: AudioContext,
  frequency: number,
  when: number,
  duration: number,
  type: OscillatorType,
  peak: number,
): void {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, when);
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(peak, when + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(when);
  oscillator.stop(when + duration + 0.02);
}

function play(sound: (context: AudioContext) => void): void {
  const context = getAudioContext();
  if (!context) return;
  if (context.state === "suspended") {
    void context.resume().then(() => sound(context));
    return;
  }
  sound(context);
}

function cue(key: string, sound: (context: AudioContext) => void): void {
  if (playedCues.has(key)) return;
  playedCues.add(key);
  play(sound);
}

/** Short high blip, once per second for the last five seconds. */
export function playCountdownTick(wordId: string, roundsPlayed: number, seconds: number): void {
  cue(`tick:${wordId}:${roundsPlayed}:${seconds}`, (context) => {
    scheduleTone(context, 988, context.currentTime, 0.08, "sine", 0.2);
  });
}

/** Bright service-bell partials. The third value is how long that overtone rings. */
const BELL_PARTIALS: ReadonlyArray<readonly [number, number, number]> = [
  [1, 0.4, 2.6],
  [2, 0.18, 1.9],
  [2.76, 0.1, 1.35],
  [3.9, 0.06, 0.9],
  [5.4, 0.035, 0.55],
];

function strikeBell(context: AudioContext, when: number, fundamental: number): void {
  for (const [ratio, peak, duration] of BELL_PARTIALS) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(fundamental * ratio, when);
    gain.gain.setValueAtTime(peak, when);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(when);
    oscillator.stop(when + duration + 0.02);
  }
}

/** Three desk-bell dings with a long ring, the usual “time’s up” sound. */
export function playTimeUp(wordId: string, roundsPlayed: number): void {
  cue(`timeup:${wordId}:${roundsPlayed}`, (context) => {
    const start = context.currentTime;
    strikeBell(context, start, 880);
    strikeBell(context, start + 0.42, 880);
    strikeBell(context, start + 0.84, 880);
  });
}
