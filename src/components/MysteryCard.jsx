function MysteryCard({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        group p-3 sm:p-4
        rounded-2xl
        border-2 border-dashed border-cyan-400/60 hover:border-cyan-400
        bg-gradient-to-br from-cyan-500/10 via-indigo-500/10 to-purple-500/10
        hover:from-cyan-500/20 hover:to-purple-500/20
        transition-all duration-200
        hover:scale-[1.03] active:scale-[0.98]
        flex flex-col justify-between items-start
        min-h-[96px]
      "
    >
      <div className="flex items-center justify-between w-full">
        <div className="text-3xl p-1.5 rounded-xl bg-cyan-500/10 border border-cyan-400/20 animate-spin-slow">
          🎲
        </div>
        <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full bg-cyan-400/20 text-cyan-300">
          Random
        </span>
      </div>

      <div>
        <h4 className="text-xs sm:text-sm font-bold text-white leading-tight group-hover:text-cyan-300 transition-colors">
          Surprise Me
        </h4>
        <p className="text-[10px] text-slate-400 mt-1">
          Pick random roaster
        </p>
      </div>
    </button>
  );
}

export default MysteryCard;