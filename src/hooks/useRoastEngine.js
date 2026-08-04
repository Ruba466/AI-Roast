import { useState } from "react";
import useLocalStorage from "./useLocalStorage";
import { generateRoast } from "../services/groq";
import personalities from "../data/personalities";

function useRoastEngine() {
  const [input, setInput] = useState("");
  const [level, setLevel] = useState("Friendly");
  const [personality, setPersonality] = useState(personalities[0]);

  // Separate input and output language
  const [inputLanguage, setInputLanguage] = useLocalStorage("roast-input-language", "Auto-detect");
  const [outputLanguage, setOutputLanguage] = useLocalStorage("roast-output-language", "English");

  const [roast, setRoast] = useState("Welcome! Try your first roast 😂");
  const [lastInput, setLastInput] = useState(""); // tracks input used for current roast (for sharing)
  const [loading, setLoading] = useState(false);

  const [history, setHistory] = useLocalStorage("roast-history", []);
  const [favorites, setFavorites] = useLocalStorage("favorite-roasts", []);
  const [stats, setStats] = useLocalStorage("stats", { totalRoasts: 0 });

  function toggleFavorite(itemToToggle) {
    const item = itemToToggle || {
      id: Date.now(),
      personality,
      level,
      inputLanguage,
      outputLanguage,
      roast,
      userInput: lastInput,
      time: "Just now",
    };

    setFavorites((prev) => {
      const exists = prev.some((f) => f.roast === item.roast);
      if (exists) return prev.filter((f) => f.roast !== item.roast);
      return [item, ...prev];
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
      const currentInput = input;

      const response = await generateRoast(
        currentInput,
        level,
        personality,
        outputLanguage,
        inputLanguage
      );

      setRoast(response);
      setLastInput(currentInput);
      setInput("");

      const newRoastItem = {
        id: Date.now(),
        personality,
        level,
        inputLanguage,
        outputLanguage,
        userInput: currentInput,
        roast: response,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setHistory((prev) => [newRoastItem, ...prev.slice(0, 19)]);
      setStats((prev) => ({
        ...prev,
        totalRoasts: (prev?.totalRoasts || 0) + 1,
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
    inputLanguage,
    setInputLanguage,
    outputLanguage,
    setOutputLanguage,
    roast,
    lastInput,
    loading,
    history,
    setHistory,
    favorites,
    setFavorites,
    toggleFavorite,
    stats,
    setStats,
    roastMe,
  };
}

export default useRoastEngine;