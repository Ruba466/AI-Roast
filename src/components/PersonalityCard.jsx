function PersonalityCard({
  personality,
  selected,
  onSelect,
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(personality)}
      className={`
        relative group p-3 sm:p-4
        rounded-2xl
        border text-left
        transition-all duration-200
        hover:scale-[1.03] active:scale-[0.98]
        flex flex-col justify-between
        ${
          selected
            ? "border-cyan-400 bg-cyan-500/15 shadow-xl shadow-cyan-500/25 ring-1 ring-cyan-400/50"
            : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20"
        }
      `}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="text-3xl p-1.5 rounded-xl bg-white/5 border border-white/5">
          {personality.emoji}
        </div>
        <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full bg-white/10 text-slate-300 border border-white/10">
          {personality.badge}
        </span>
      </div>

      <div>
        <h4 className="text-xs sm:text-sm font-bold text-white leading-tight group-hover:text-cyan-300 transition-colors">
          {personality.name}
        </h4>
        <p className="text-[10px] text-slate-400 mt-1 line-clamp-1">
          {personality.description}
        </p>
      </div>
    </button>
  );
}

export default PersonalityCard;