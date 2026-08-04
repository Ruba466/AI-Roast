import Groq from "groq-sdk";
import { USE_FAKE_AI } from "../config/config";
import fakeRoasts from "../data/fakeRoasts";

export async function generateRoast(
  userInput,
  level,
  personality,
  outputLanguage = "English",
  inputLanguage = "Auto-detect"
) {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;

  // Fallback to pre-written roasts if USE_FAKE_AI is active or no API key is set
  if (USE_FAKE_AI || !apiKey || apiKey.trim() === "" || apiKey === "your_groq_api_key_here") {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return fakeRoasts[Math.floor(Math.random() * fakeRoasts.length)];
  }

  const groq = new Groq({ apiKey, dangerouslyAllowBrowser: true });

  const inputContext =
    inputLanguage === "Auto-detect"
      ? "The user's input language may be anything — detect it automatically."
      : `The user's input is written in ${inputLanguage}.`;

  const outputInstructions = {
    English: "Respond in English.",
    Hindi: "Respond in Hindi (Devanagari script: हिन्दी).",
    Hinglish: "Respond in Hinglish (Hindi words written in English/Latin alphabet, e.g. 'Bhai tu rehne de, teri koi aukaat nahi').",
    Malayalam: "Respond in Malayalam script (മലയാളം). Use funny, authentic Kerala Malayalam humor and expressions.",
    Manglish: "Respond in Manglish (Malayalam words written in English/Latin alphabet, e.g. 'Nee aaraudeyaa ninnod idokke paranjadh'). Use popular funny Kerala slang.",
    Spanish: "Respond in Spanish (Español).",
    French: "Respond in French (Français).",
    German: "Respond in German (Deutsch).",
    Japanese: "Respond in Japanese (日本語).",
  };

  const outputGuide = outputInstructions[outputLanguage] || `Respond in ${outputLanguage}.`;

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: `You are ${personality.prompt}.

${inputContext}
CRITICAL: No matter what language the user writes in, you MUST ALWAYS respond ONLY in ${outputLanguage}. Never use any other language in your output.

Roast Level: ${level}
Output Language: ${outputLanguage}

Rules:
- ${outputGuide}
- ALWAYS respond in ${outputLanguage} regardless of input language.
- Keep it funny, witty, and sharp, matching the humor style of ${outputLanguage}.
- Never use offensive or hateful language.
- Maximum 40 words.
- Roast the user based on the meaning of what they typed.`,
      },
      {
        role: "user",
        content: userInput,
      },
    ],
  });

  return completion.choices[0].message.content;
}