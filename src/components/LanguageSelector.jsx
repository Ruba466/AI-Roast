import { useState, useRef, useEffect } from "react";

const outputLanguages = [
  { name: "English", flag: "🌐" },
  { name: "Hindi", flag: "🇮🇳" },
  { name: "Hinglish", flag: "🎭" },
  { name: "Malayalam", flag: "🌴" },
  { name: "Manglish", flag: "💬" },
  { name: "Spanish", flag: "🇲🇽" },
  { name: "French", flag: "🇫🇷" },
  { name: "German", flag: "🇩🇪" },
  { name: "Japanese", flag: "🇯🇵" },
];

const inputLanguages = [
  { name: "Auto-detect", flag: "🔍" },
  { name: "English", flag: "🌐" },
  { name: "Hindi", flag: "🇮🇳" },
  { name: "Malayalam", flag: "🌴" },
  { name: "Spanish", flag: "🇲🇽" },
  { name: "French", flag: "🇫🇷" },
  { name: "German", flag: "🇩🇪" },
  { name: "Japanese", flag: "🇯🇵" },
];

function LanguageSelector({ language, setLanguage, label = "Output Language", type = "output" }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const languages = type === "input" ? inputLanguages : outputLanguages;
  const selectedLang = languages.find((l) => l.name === language) || languages[0];

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left w-full" ref={dropdownRef}>
      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
        {label}
      </label>

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="
          w-full flex items-center justify-between
          px-3.5 py-2.5 rounded-xl
          bg-white/5 hover:bg-white/10
          border border-white/10 hover:border-cyan-500/40
          text-white text-sm font-medium
          transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-cyan-500/30
        "
      >
        <span className="flex items-center gap-2">
          <span className="text-base">{selectedLang.flag}</span>
          <span>{selectedLang.name}</span>
        </span>
        <svg
          className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="
          absolute right-0 left-0 mt-2 z-50
          rounded-xl bg-slate-900/95 backdrop-blur-xl
          border border-white/10 shadow-2xl shadow-cyan-950/50
          py-1.5 max-h-52 overflow-y-auto
        ">
          {languages.map((lang) => (
            <button
              key={lang.name}
              type="button"
              onClick={() => {
                setLanguage(lang.name);
                setIsOpen(false);
              }}
              className={`
                w-full flex items-center justify-between px-3.5 py-2 text-sm text-left
                transition-colors duration-150
                ${language === lang.name
                  ? "bg-cyan-500/20 text-cyan-300 font-semibold"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
                }
              `}
            >
              <span className="flex items-center gap-2.5">
                <span className="text-base">{lang.flag}</span>
                <span>{lang.name}</span>
              </span>
              {language === lang.name && <span className="text-cyan-400 text-xs">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default LanguageSelector;
