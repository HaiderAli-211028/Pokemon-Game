export default function PlayerCard({
  label,
  player,
  score,
  highlight = false,
}) {
  if (!player) return null;
  const { name, pokemon } = player;
  console.log(pokemon);
  return (
    <div
      className={`pokemon-card card flex items-center gap-6 relative overflow-hidden ${
        highlight ? "ring-2 ring-blue-400 ring-opacity-60" : ""
      }`}
    >
      <div className="relative">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-slate-700/50 to-slate-800/50 backdrop-blur-sm border border-white/10 flex items-center justify-center overflow-hidden">
          {pokemon?.image ? (
            <>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 animate-pulse"></div>
              <img
                src={pokemon.image}
                alt={pokemon.name}
                className="relative w-full h-full object-contain filter drop-shadow-lg"
              />
            </>
          ) : (
            <span className="text-slate-500 text-2xl">❓</span>
          )}
        </div>
      </div>

      <div className="flex-1">
        <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">
          {label}
        </div>
        <div className="font-bold text-xl text-white mb-1">
          {name || "Unknown Trainer"}
        </div>
        <div className="text-slate-300 capitalize font-medium">
          {pokemon?.name || "No Pokémon"}
        </div>
      </div>

      <div className="text-center">
        <div className="text-xs text-slate-400 font-semibold mb-1">SCORE</div>
        <div className="text-4xl font-extrabold text-transparent bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text">
          {score}
        </div>
      </div>
    </div>
  );
}
