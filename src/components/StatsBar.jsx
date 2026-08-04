function StatsBar({ stats, historyCount, favoritesCount, currentPersonality }) {
  const total = stats?.totalRoasts || historyCount || 0;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-400/30 flex items-center justify-center text-xl">
          🔥
        </div>
        <div>
          <p className="text-xs text-slate-400 font-medium">Total Generated</p>
          <p className="text-lg font-bold text-white leading-tight">{total} <span className="text-xs font-normal text-cyan-400">Roasts</span></p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-400/30 flex items-center justify-center text-xl">
          ⭐
        </div>
        <div>
          <p className="text-xs text-slate-400 font-medium">Saved Favorites</p>
          <p className="text-lg font-bold text-white leading-tight">{favoritesCount} <span className="text-xs font-normal text-amber-400">Saved</span></p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/30 flex items-center justify-center text-xl">
          {currentPersonality?.emoji || "🎭"}
        </div>
        <div>
          <p className="text-xs text-slate-400 font-medium">Active Personality</p>
          <p className="text-sm font-semibold text-white leading-tight">{currentPersonality?.name || "Comedian"}</p>
        </div>
      </div>
    </div>
  );
}

export default StatsBar;
