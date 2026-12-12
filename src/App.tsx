import { findWord } from "./data/words";
import { PrivacyScreen } from "./components/PrivacyScreen";
import { useGameSession } from "./hooks/useGameSession";
import { ExhaustedPage } from "./pages/ExhaustedPage";
import { GamePage } from "./pages/GamePage";
import { HomePage } from "./pages/HomePage";
import { ResultsPage } from "./pages/ResultsPage";

export default function App() {
  const game = useGameSession();
  const { session } = game;
  const roundNumber =
    session.phase === "timeout" ? session.roundsPlayed : session.roundsPlayed + 1;
  const wordIsVisible = session.phase === "revealed" || session.phase === "timeout";
  const showCategory = wordIsVisible || session.phase === "playing";
  const currentEntry = showCategory ? findWord(session.currentWordId) : null;

  return (
    <div className="app">
      <main className="shell">
        {session.phase === "home" && (
          <HomePage
            difficulty={session.difficulty}
            timerSetting={session.timerSetting}
            onDifficulty={game.setDifficulty}
            onTimer={game.setTimer}
            onStart={game.startGame}
          />
        )}
        {session.phase === "privacy" && (
          <PrivacyScreen
            roundNumber={roundNumber}
            repeatingWord={session.repeatingWord}
            onReady={game.confirmReady}
            onAbandon={game.abandonWord}
            onEnd={game.endGame}
          />
        )}
        {(session.phase === "playing" || session.phase === "revealed" || session.phase === "timeout") && (
          <GamePage
            key={session.phase}
            phase={session.phase}
            roundNumber={roundNumber}
            category={currentEntry?.category ?? null}
            word={wordIsVisible ? (currentEntry?.word ?? null) : null}
            remainingSeconds={session.remainingSeconds}
            timerSetting={session.timerSetting}
            onReveal={game.revealWord}
            onGuess={game.markGuessed}
            onSkip={game.markSkipped}
            onNext={game.nextRound}
            onEnd={game.endGame}
          />
        )}
        {session.phase === "results" && <ResultsPage session={session} onNewGame={game.newGame} />}
        {session.phase === "exhausted" && (
          <ExhaustedPage session={session} onRestart={game.restart} onHome={game.newGame} />
        )}
      </main>
    </div>
  );
}
