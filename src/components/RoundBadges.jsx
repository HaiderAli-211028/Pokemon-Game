export default function RoundBadges({ rounds, p1Name, p2Name }) {
  return (
    <div className="card">
      <h3 className="font-bold text-lg text-white mb-4 flex items-center gap-2">
        <span className="text-yellow-400">🥊</span> Battle Rounds
      </h3>
      <div className="flex gap-3 justify-center">
        {[1, 2, 3].map((r) => {
          const result = rounds.find((x) => x.round === r);
          const label = result
            ? result.winner === "p1"
              ? p1Name || "Fighter 1"
              : p2Name || "Fighter 2"
            : "Pending";
          const color = result
            ? result.winner === "p1"
              ? "bg-gradient-to-r from-emerald-500/20 to-green-500/20 text-emerald-300 border-emerald-400/30"
              : "bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-indigo-300 border-indigo-400/30"
            : "bg-slate-700/30 text-slate-400 border-slate-600/30";
          return (
            <div
              key={r}
              className={`flex flex-col items-center gap-2 border ${color} px-4 py-3 rounded-2xl backdrop-blur-sm min-w-[100px]`}
            >
              <div className="font-bold text-sm">Round {r}</div>
              <div className="text-xs font-medium">{label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
