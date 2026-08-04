import { useState } from "react";
import useLocalStorage from "./useLocalStorage";
import { generateRoast } from "../services/groq";
import personalities from "../data/personalities";

function useRoastEngine() {

  const [input, setInput] = useState("");
  const [level, setLevel] = useState("Friendly");
  const [personality, setPersonality] = useState(personalities[0]);
  const [language, setLanguage] = useLocalStorage("roast-language", "English");

  const [roast, setRoast] = useState(
    "Welcome! Try your first roast 😂"
  );

  const [loading, setLoading] = useState(false);

  const [history, setHistory] = useLocalStorage(
    "roast-history",
    []
  );
  const [favorites, setFavorites] = useLocalStorage(
    "favorite-roasts",
    []
  );
  const [stats, setStats] = useLocalStorage(
    "stats",
    {
      totalRoasts: 0
    }
  );
  const [theme, setTheme] = useLocalStorage(
    "theme",
    "dark"
  );

  function toggleFavorite(itemToToggle) {
    const item = itemToToggle || {
      id: Date.now(),
      personality,
      level,
      language,
      roast,
      time: "Just now"
    };

    setFavorites(prev => {
      const exists = prev.some(f => f.roast === item.roast);
      if (exists) {
        return prev.filter(f => f.roast !== item.roast);
      } else {
        return [item, ...prev];
      }
    });
  }

  async function roastMe() {

    if (loading) return;

    if (input.trim() === "") {

      setRoast("Please tell me something first 😊");

      return;

    }

    try {

      setLoading(true);

      const response = await generateRoast(
        input,
        level,
        personality,
        language
      );

      setRoast(response);
      setInput("");

      const newRoastItem = {
        id: Date.now(),
        personality,
        level,
        language,
        roast: response,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setHistory(prev => [
        newRoastItem,
        ...prev.slice(0, 19),
      ]);

      setStats(prev => ({
        ...prev,
        totalRoasts: (prev?.totalRoasts || 0) + 1
      }));

    } catch (error) {

      console.error(error);

      setRoast("Something went wrong 😢");

    } finally {

      setLoading(false);

    }

  }

  return {

    input,
    setInput,

    level,
    setLevel,

    personality,
    setPersonality,

    language,
    setLanguage,

    roast,

    loading,

    history,
    setHistory,

    favorites,
    setFavorites,
    toggleFavorite,

    stats,
    setStats,

    theme,
    setTheme,

    roastMe

  };

}

export default useRoastEngine;