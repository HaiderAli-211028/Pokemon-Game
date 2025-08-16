export default function Scoreboard({ p1Name, p2Name, p1Score, p2Score }) {
  return (
    <div className="grid grid-cols-2 gap-6">
      <div className="pokemon-card card text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-pink-500/10"></div>
        <div className="relative z-10">
          <div className="text-sm uppercase text-slate-300 font-semibold mb-2">
            {p1Name}
          </div>
          <div className="text-5xl font-extrabold text-transparent bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text">
            {p1Score}
          </div>
          <div className="text-xs text-slate-400 mt-1">VICTORIES</div>
        </div>
      </div>
      <div className="pokemon-card card text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10"></div>
        <div className="relative z-10">
          <div className="text-sm uppercase text-slate-300 font-semibold mb-2">
            {p2Name}
          </div>
          <div className="text-5xl font-extrabold text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">
            {p2Score}
          </div>
          <div className="text-xs text-slate-400 mt-1">VICTORIES</div>
        </div>
      </div>
    </div>
  );
}
