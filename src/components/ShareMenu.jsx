import { useState } from "react";

function ShareMenu({ roast, userInput, personality }) {
  const [copied, setCopied] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const appUrl = window.location.origin;
  const roasterName = personality?.name || "AI";

  const shareText = `🔥 AI just roasted me!\n\nI said: "${userInput}"\n\n${roasterName} replied: "${roast}"\n\n🎯 Think you can handle the heat? Try it yourself!\n👉 ${appUrl}\n\n#AIRoastMe #GetRoasted`;

  const twitterText = `🔥 ${roasterName} just roasted me!\n\n"${roast}"\n\nTry getting roasted yourself 👇\n${appUrl} #AIRoastMe`;

  const whatsappText = `🔥 *AI just roasted me!*\n\nI said: _"${userInput}"_\n\n*${roasterName}* replied: _"${roast}"_\n\nTry it yourself! 👉 ${appUrl}`;

  async function handleNativeShare() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "AI Roast Me 🔥",
          text: shareText,
          url: appUrl,
        });
      } catch {
        // user cancelled — no-op
      }
    } else {
      handleCopy();
    }
  }

  function handleCopy() {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function shareWhatsApp() {
    window.open(
      `https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappText)}`,
      "_blank"
    );
  }

  function shareTwitter() {
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(twitterText)}`,
      "_blank"
    );
  }

  function shareTelegram() {
    window.open(
      `https://t.me/share/url?url=${encodeURIComponent(appUrl)}&text=${encodeURIComponent(shareText)}`,
      "_blank"
    );
  }

  const disabled = !roast || roast.startsWith("Welcome!") || roast.startsWith("Please");

  if (disabled) {
    return (
      <button
        type="button"
        disabled
        className="
          flex items-center gap-2 px-4 py-2.5
          rounded-xl bg-white/5 border border-white/10
          text-slate-500 text-sm font-semibold
          cursor-not-allowed
        "
        title="Generate a roast first to share it"
      >
        <span>📤</span>
        <span>Share</span>
      </button>
    );
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="
          flex items-center gap-2 px-4 py-2.5
          rounded-xl
          bg-gradient-to-r from-pink-500/20 to-purple-500/20
          hover:from-pink-500/30 hover:to-purple-500/30
          border border-pink-400/30 hover:border-pink-400/60
          text-pink-300 text-sm font-semibold
          transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-pink-500/30
        "
      >
        <span>📤</span>
        <span>Share</span>
        <svg
          className={`w-3.5 h-3.5 transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="
          absolute bottom-full mb-2 left-0 z-50 min-w-[200px]
          rounded-2xl bg-slate-900/98 backdrop-blur-xl
          border border-white/10 shadow-2xl shadow-purple-950/50
          p-2 space-y-1
        ">
          <p className="text-[10px] text-slate-500 uppercase tracking-wider px-3 pt-1 pb-0.5 font-semibold">
            Share Roast
          </p>

          <button
            type="button"
            onClick={shareWhatsApp}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-green-500/10 text-sm text-white transition-colors"
          >
            <span className="text-xl">💬</span>
            <span className="font-medium">WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={shareTwitter}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-sky-500/10 text-sm text-white transition-colors"
          >
            <span className="text-xl">🐦</span>
            <span className="font-medium">Twitter / X</span>
          </button>

          <button
            type="button"
            onClick={shareTelegram}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-blue-500/10 text-sm text-white transition-colors"
          >
            <span className="text-xl">✈️</span>
            <span className="font-medium">Telegram</span>
          </button>

          <div className="border-t border-white/10 my-1" />

          <button
            type="button"
            onClick={handleCopy}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 text-sm text-white transition-colors"
          >
            <span className="text-xl">{copied ? "✅" : "📋"}</span>
            <span className="font-medium">{copied ? "Copied!" : "Copy Text"}</span>
          </button>

          {navigator.share && (
            <button
              type="button"
              onClick={handleNativeShare}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 text-sm text-white transition-colors"
            >
              <span className="text-xl">📱</span>
              <span className="font-medium">More options…</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default ShareMenu;
