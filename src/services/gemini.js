import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export async function generateRoast(userInput, level) {

  const prompt = `
You are a witty stand-up comedian.

Roast Level: ${level}

Rules:
- Be funny.
- Never use hate speech.
- Never insult race, religion or disabilities.
- Keep it under 40 words.
- Roast this:

"${userInput}"
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-pro",
    contents: prompt,
  });

  return response.text ?? "No roast generated.";
}