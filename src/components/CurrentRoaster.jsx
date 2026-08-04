function CurrentRoaster({ personality, onSwitchRoaster, onSurprise }) {
  const badgeColors = {
    Common: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    Rare: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    Epic: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    Legendary: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  };

  return (
    <div
      className={`
        rounded-2xl
        bg-gradient-to-r
        ${personality.color}
        p-[1.5px]
        shadow-lg
      `}
    >
      <div className="rounded-[14px] bg-slate-950/90 backdrop-blur-xl p-3.5 sm:p-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="text-3xl sm:text-4xl p-2 rounded-xl bg-white/5 border border-white/10 shrink-0">
            {personality.emoji}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-white truncate">
                {personality.name}
              </h2>
              <span
                className={`
                  px-2 py-0.5
                  rounded-full
                  text-[10px]
                  font-semibold
                  border
                  shrink-0
                  ${badgeColors[personality.badge] || "bg-slate-500/20 text-slate-300 border-slate-500/30"}
                `}
              >
                {personality.badge}
              </span>
            </div>
            <p className="text-xs text-slate-400 truncate mt-0.5">
              {personality.description}
            </p>
          </div>
        </div>

        {onSurprise && (
          <button
            type="button"
            onClick={onSurprise}
            className="
              px-3 py-1.5
              rounded-xl
              bg-cyan-500/10 hover:bg-cyan-500/20
              border border-cyan-400/30 hover:border-cyan-400/60
              text-cyan-300 text-xs font-semibold
              transition-all duration-200 shrink-0
              flex items-center gap-1.5
            "
            title="Random personality"
          >
            <span>🎲</span>
            <span className="hidden sm:inline">Surprise</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default CurrentRoaster;