import { useState } from "react";
import Hero from "./components/Hero";
import RoastInput from "./components/RoastInput";
import RoastLevel from "./components/RoastLevel";
import LanguageSelector from "./components/LanguageSelector";
import PersonalityGrid from "./components/PersonalityGrid";
import RoastButton from "./components/RoastButton";
import RoastCard from "./components/RoastCard";
import LoadingSpinner from "./components/LoadingSpinner";
import CurrentRoaster from "./components/CurrentRoaster";
import RoastHistory from "./components/RoastHistory";
import FavoritesList from "./components/FavoritesList";
import StatsBar from "./components/StatsBar";
import FloatingBlobs from "./components/FloatingBlobs";
import useRoastEngine from "./hooks/useRoastEngine";
import personalities from "./data/personalities";

function App() {
  const roastEngine = useRoastEngine();
  const [activeTab, setActiveTab] = useState("personalities");

  function surpriseRoaster() {
    const random = personalities[Math.floor(Math.random() * personalities.length)];
    roastEngine.setPersonality(random);
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 relative overflow-x-hidden flex flex-col justify-between p-3 sm:p-6 lg:p-8 font-sans selection:bg-cyan-500/30">
      {/* Background Ambient Animation */}
      <FloatingBlobs />

      {/* Main Container Wrapper */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col gap-6 my-auto">
        
        {/* FIRST VIEWPORT PANEL (Fits cleanly on 1080p / 768p Desktop) */}
        <div className="rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-2xl shadow-2xl p-5 sm:p-7 lg:p-8 flex flex-col justify-between">
          {/* Header */}
          <Hero />

          {/* Core Workflow Grid: Left = Controls & Input, Right = Output */}
          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            
            {/* LEFT COLUMN: Input & Controls (Span 7) */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              
              {/* Row 1: Input Language, Output Language & Roast Level */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                <div className="sm:col-span-4">
                  <LanguageSelector
                    label="Input Language"
                    type="input"
                    language={roastEngine.inputLanguage}
                    setLanguage={roastEngine.setInputLanguage}
                  />
                </div>
                <div className="sm:col-span-4">
                  <LanguageSelector
                    label="Output Language"
                    type="output"
                    language={roastEngine.outputLanguage}
                    setLanguage={roastEngine.setOutputLanguage}
                  />
                </div>
                <div className="sm:col-span-4">
                  <RoastLevel
                    level={roastEngine.level}
                    setLevel={roastEngine.setLevel}
                  />
                </div>
              </div>

              {/* Row 2: Active Personality Quick Badge */}
              <CurrentRoaster
                personality={roastEngine.personality}
                onSurprise={surpriseRoaster}
              />

              {/* Row 3: Input Textarea */}
              <RoastInput
                input={roastEngine.input}
                setInput={roastEngine.setInput}
                roastMe={roastEngine.roastMe}
              />

              {/* Row 4: Primary Action Button */}
              <RoastButton
                roastMe={roastEngine.roastMe}
                loading={roastEngine.loading}
              />
            </div>

            {/* RIGHT COLUMN: Output Roast Card (Span 5) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              {roastEngine.loading ? (
                <LoadingSpinner personality={roastEngine.personality} />
              ) : (
                <RoastCard
                  roast={roastEngine.roast}
                  userInput={roastEngine.lastInput}
                  personality={roastEngine.personality}
                  level={roastEngine.level}
                  outputLanguage={roastEngine.outputLanguage}
                  favorites={roastEngine.favorites}
                  toggleFavorite={roastEngine.toggleFavorite}
                />
              )}
            </div>

          </div>
        </div>

        {/* SECONDARY SECTION (BELOW THE FIRST VIEWPORT) */}
        <div id="secondary-features" className="rounded-3xl border border-white/10 bg-slate-900/40 backdrop-blur-xl p-5 sm:p-7 shadow-xl space-y-6">
          {/* Stats Bar Header */}
          <StatsBar
            stats={roastEngine.stats}
            historyCount={roastEngine.history?.length || 0}
            favoritesCount={roastEngine.favorites?.length || 0}
            currentPersonality={roastEngine.personality}
          />

          {/* Secondary Features Tab Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2 p-1 rounded-2xl bg-white/5 border border-white/10">
              <button
                type="button"
                onClick={() => setActiveTab("personalities")}
                className={`
                  px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2
                  ${activeTab === "personalities"
                    ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/30"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                  }
                `}
              >
                <span>🎭</span> <span>20 Personalities</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("history")}
                className={`
                  px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2
                  ${activeTab === "history"
                    ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/30"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                  }
                `}
              >
                <span>📜</span> <span>History</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-white/20 text-white">
                  {roastEngine.history?.length || 0}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("favorites")}
                className={`
                  px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2
                  ${activeTab === "favorites"
                    ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/30"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                  }
                `}
              >
                <span>⭐</span> <span>Favorites</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-white/20 text-white">
                  {roastEngine.favorites?.length || 0}
                </span>
              </button>
            </div>

            <p className="text-xs text-slate-500 hidden md:block">
              Click any personality above to switch roasters instantly!
            </p>
          </div>

          {/* Active Tab Content Display */}
          <div className="pt-2">
            {activeTab === "personalities" && (
              <PersonalityGrid
                personality={roastEngine.personality}
                setPersonality={roastEngine.setPersonality}
              />
            )}

            {activeTab === "history" && (
              <RoastHistory history={roastEngine.history} />
            )}

            {activeTab === "favorites" && (
              <FavoritesList
                favorites={roastEngine.favorites}
                toggleFavorite={roastEngine.toggleFavorite}
              />
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;