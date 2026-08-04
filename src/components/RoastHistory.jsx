import ActionButton from "./ActionButton";
import { speakText } from "../utils/speech";

function RoastHistory({ history }) {
  if (!history || history.length === 0) {
    return (
      <div className="rounded-2xl bg-white/5 border border-white/10 p-8 text-center text-slate-400">
        <div className="text-4xl mb-2">📜</div>
        <p className="text-sm">No roast history yet.</p>
        <p className="text-xs text-slate-500 mt-1">Generate your first roast to see history here!</p>
      </div>
    );
  }

  function copyText(text) {
    navigator.clipboard.writeText(text);
  }

  return (
    <div className="space-y-4">
      {history.map((item) => (
        <div
          key={item.id}
          className="rounded-2xl bg-white/5 border border-white/10 p-5 hover:border-cyan-400/30 transition-all duration-200"
        >
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">
                {item.personality?.emoji || "🔥"}
              </span>
              <span className="font-semibold text-white text-sm">
                {item.personality?.name || "AI Roaster"}
              </span>
              {item.level && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-400/20">
                  {item.level}
                </span>
              )}
            </div>

            <span className="text-xs text-slate-400 font-mono">
              {item.time}
            </span>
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

export default RoastHistory;