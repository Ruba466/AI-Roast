import { useState } from "react";
import personalities from "../data/personalities";
import PersonalityCard from "./PersonalityCard";
import MysteryCard from "./MysteryCard";

function PersonalityGrid({
  personality,
  setPersonality,
}) {
  const [filter, setFilter] = useState("All");

  function surpriseMe() {
    const random = personalities[Math.floor(Math.random() * personalities.length)];
    setPersonality(random);
  }

  const categories = ["All", "Common", "Rare", "Epic", "Legendary"];

  const filteredPersonalities = filter === "All"
    ? personalities
    : personalities.filter(p => p.badge === filter);

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span>🎭</span> Choose Your Roaster
          </h2>
          <p className="text-xs text-slate-400">
            Select from {personalities.length} unique AI roasting personas
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`
                px-2.5 py-1 rounded-lg text-xs font-semibold transition-all duration-150
                ${filter === cat
                  ? "bg-cyan-500 text-white shadow-md shadow-cyan-500/30"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
        <MysteryCard onClick={surpriseMe} />

        {filteredPersonalities.map((item) => (
          <PersonalityCard
            key={item.id}
            personality={item}
            selected={personality.id === item.id}
            onSelect={setPersonality}
          />
        ))}
      </div>
    </div>
  );
}

export default PersonalityGrid;