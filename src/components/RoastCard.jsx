import { useRef, useState } from "react";
import ActionButton from "./ActionButton";
import { downloadRoast } from "../utils/downloadRoast";
import { speakText } from "../utils/speech";

function RoastCard({ roast, personality, level, language, favorites = [], toggleFavorite }) {
  const cardRef = useRef();
  const [copied, setCopied] = useState(false);

  const isFavorite = favorites.some(f => f.roast === roast);

  function copyRoast() {
    navigator.clipboard.writeText(roast);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function speakRoast() {
    speakText(roast, language);
  }

  return (
    <div className="relative group">
      {/* Ambient background glow based on personality color */}
      <div className={`absolute -inset-1 bg-gradient-to-r ${personality?.color || "from-cyan-500 to-indigo-500"} rounded-[28px] opacity-25 group-hover:opacity-40 blur-xl transition-all duration-500`} />

      <div
        ref={cardRef}
        className="
          relative h-full flex flex-col justify-between
          rounded-3xl
          bg-slate-900/90 backdrop-blur-2xl
          border border-white/15 hover:border-cyan-400/40
          p-6 sm:p-7
          shadow-2xl shadow-cyan-950/40
          transition-all duration-300
        "
      >
        {/* Top Header info */}
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-2xl shadow-inner">
                {personality?.emoji || "🔥"}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white leading-tight flex items-center gap-2">
                  {personality?.name || "AI Roaster"}
                </h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[11px] font-medium text-cyan-300">
                    {level || "Savage"} Roast
                  </span>
                  {language && (
                    <span className="text-[10px] px-2 py-0.2 rounded-full bg-white/10 text-slate-300">
                      {language}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Favorite button */}
            {toggleFavorite && (
              <button
                type="button"
                onClick={() => toggleFavorite({
                  id: Date.now(),
                  personality,
                  level,
                  language,
                  roast,
                  time: "Just now"
                })}
                className={`
                  p-2.5 rounded-2xl border transition-all duration-200 text-lg
                  ${isFavorite
                    ? "bg-amber-400/20 border-amber-400/50 text-amber-300 shadow-lg shadow-amber-500/20 scale-105"
                    : "bg-white/5 border-white/10 text-slate-400 hover:text-amber-300 hover:bg-white/10"
                  }
                `}
                title={isFavorite ? "Remove from Favorites" : "Save to Favorites"}
              >
                {isFavorite ? "★" : "☆"}
              </button>
            )}
          </div>

          {/* Roast text block */}
          <div className="my-6 min-h-[110px] flex items-center">
            <p className="text-lg sm:text-xl font-medium italic leading-relaxed text-slate-100 selection:bg-cyan-500/30">
              "{roast}"
            </p>
          </div>
        </div>

        {/* Actions & Footer */}
        <div>
          <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-white/10">
            <ActionButton
              icon={copied ? "✅" : "📋"}
              text={copied ? "Copied!" : "Copy"}
              onClick={copyRoast}
            />

            <ActionButton
              icon="🔊"
              text="Listen"
              onClick={speakRoast}
            />

            <ActionButton
              icon="📸"
              text="Download"
              onClick={() => downloadRoast(cardRef)}
            />
          </div>

          <div className="mt-4 text-center">
            <p className="text-[11px] text-slate-500 tracking-wide font-medium">
              🔥 Powered by Groq Llama 3.3 • Instant AI Roast
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoastCard;