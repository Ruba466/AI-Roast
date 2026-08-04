import ActionButton from "./ActionButton";
import { speakText } from "../utils/speech";

function FavoritesList({ favorites, toggleFavorite }) {
  if (!favorites || favorites.length === 0) {
    return (
      <div className="rounded-2xl bg-white/5 border border-white/10 p-8 text-center text-slate-400">
        <div className="text-4xl mb-2">⭐</div>
        <p className="text-sm">No favorite roasts saved yet.</p>
        <p className="text-xs text-slate-500 mt-1">Click the star icon on any roast card to save it here!</p>
      </div>
    );
  }

  function copyText(text) {
    navigator.clipboard.writeText(text);
  }

  return (
    <div className="space-y-4">
      {favorites.map((item, idx) => (
        <div
          key={item.id || idx}
          className="rounded-2xl bg-white/5 border border-white/10 p-5 hover:border-amber-400/30 transition-all duration-200"
        >
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">{item.personality?.emoji || "🔥"}</span>
              <span className="font-semibold text-white text-sm">
                {item.personality?.name || "AI Roast"}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20">
                {item.level || "Roast"}
              </span>
            </div>

            <button
              onClick={() => toggleFavorite(item)}
              className="text-amber-400 hover:text-amber-300 transition-colors p-1"
              title="Remove from favorites"
            >
              ★
            </button>
          </div>

          <p className="text-slate-200 text-sm italic leading-relaxed mb-4">
            "{item.roast}"
          </p>

          <div className="flex items-center gap-2 pt-3 border-t border-white/5">
            <ActionButton
              icon="📋"
              text="Copy"
              onClick={() => copyText(item.roast)}
            />
            <ActionButton
              icon="🔊"
              text="Listen"
              onClick={() => speakText(item.roast, item.language)}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default FavoritesList;
