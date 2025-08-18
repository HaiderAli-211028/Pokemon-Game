import { useGameStore } from "../store/useGameStore";
import PlayerCard from "../components/PlayerCard";
import Scoreboard from "../components/Scoreboard";
import RoundBadges from "../components/RoundBadges";
import BattleControls from "../components/BattleControls";

export default function Battle() {
  const players = useGameStore((s) => s.players);
  const scores = useGameStore((s) => s.scores);
  const rounds = useGameStore((s) => s.rounds);
  const winner = useGameStore((s) => s.winner);
  const winnerReason = useGameStore((s) => s.winnerReason);
  const playNextRound = useGameStore((s) => s.playNextRound);
  const resetBattle = useGameStore((s) => s.resetBattle);
  const resetGame = useGameStore((s) => s.resetGame);

  const p1 = players.p1;
  const p2 = players.p2;

  const playingDisabled = Boolean(winner) || rounds.length >= 3;

  const getButtonText = () => {
    if (winner) {
      return `${winner === "p1" ? p1.name : p2.name} Victorious!`;
    }
    if (rounds.length === 0) {
      return (
        <>
          <img
            src="/ball.png"
            alt="Battle Start"
            className="inline w-5 h-5 mr-1 align-middle"
          />
          Begin Battle
        </>
      );
    }

    return "⚔️ Next Round";
  };

  const getInstructionText = () => {
    if (winner) {
      return `The champion has emerged! ${
        winner === "p1" ? p1.name : p2.name
      } claims victory in this epic battle!`;
    }
    if (rounds.length === 0) {
      return 'The arena awaits... Click "Begin Battle" to unleash the first clash of titans!';
    }
    return 'The battle rages on! Click "Next Round" to determine the next victor!';
  };

  return (
    <section className="space-y-8">
      <div className="grid md:grid-cols-2 gap-6">
        <PlayerCard label="Fighter 1" player={p1} score={scores.p1} />
        <PlayerCard label="Fighter 2" player={p2} score={scores.p2} />
      </div>

      <RoundBadges rounds={rounds} p1Name={p1.name} p2Name={p2.name} />

      {winner ? (
        <div className="card bg-gradient-to-r from-yellow-500/20 via-orange-500/20 to-red-500/20 border-yellow-400/30 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/10 to-orange-400/10 animate-pulse"></div>
          <div className="relative z-10">
            <h3 className="text-2xl font-extrabold text-transparent bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text">
              🏆 Champion: {winner === "p1" ? p1.name : p2.name}
            </h3>
            <p className="text-slate-200 mt-2 text-lg">{winnerReason}</p>
          </div>
        </div>
      ) : (
        <div className="card border-blue-400/30 bg-gradient-to-br from-blue-900/30 to-purple-900/30">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-6 rounded-full bg-blue-400/20 flex items-center justify-center animate-pulse">
              <span className="text-blue-300 text-sm">⚡</span>
            </div>
            <h3 className="text-lg font-bold text-blue-200">Battle Status</h3>
          </div>
          <p className="text-slate-200 text-lg">{getInstructionText()}</p>
        </div>
      )}

      <Scoreboard
        p1Name={p1.name || "Fighter 1"}
        p2Name={p2.name || "Fighter 2"}
        p1Score={scores.p1}
        p2Score={scores.p2}
      />

      <BattleControls
        onPlay={playNextRound}
        onReset={resetBattle}
        onMoveToHome={resetGame}
        disabled={playingDisabled}
        buttonText={getButtonText()}
        isGameOver={Boolean(winner)}
      />
    </section>
  );
}
