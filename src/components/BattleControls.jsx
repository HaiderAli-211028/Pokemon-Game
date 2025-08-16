export default function BattleControls({
  onPlay,
  onReset,
  onMoveToHome,
  disabled,
  buttonText = "Fight",
  isGameOver = false,
}) {
  return (
    <div className="flex items-center justify-center gap-4 pt-4">
      <button
        onClick={onPlay}
        disabled={disabled}
        className={`inline-flex items-center justify-center gap-2 rounded-2xl px-8 py-4 font-bold text-lg transition-all shadow-xl hover:shadow-2xl active:scale-95 ${
          isGameOver
            ? "bg-gradient-to-r from-yellow-500 to-orange-600 text-white hover:from-yellow-600 hover:to-orange-700 disabled:opacity-50"
            : "bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
        }`}
      >
        {buttonText}
      </button>
      <button
        onClick={onReset}
        className="inline-flex items-center justify-center rounded-xl border border-slate-500/50 bg-slate-800/50 backdrop-blur-sm text-slate-200 px-6 py-3 font-medium hover:bg-slate-700/50 hover:border-slate-400/50 transition-all"
      >
        Reset Round
      </button>
      {isGameOver && (
        <button
          onClick={onMoveToHome}
          className="inline-flex items-center justify-center rounded-xl border border-slate-500/50 bg-slate-700/50 backdrop-blur-sm text-slate-200 px-6 py-3 font-medium hover:bg-slate-600/50 hover:border-slate-400/50 transition-all"
        >
          New Battle
        </button>
      )}
    </div>
  );
}
