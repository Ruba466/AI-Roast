// Language code mapping for Web Speech API
export const languageVoiceMap = {
  English: "en-US",
  Hindi: "hi-IN",
  Hinglish: "hi-IN",
  Malayalam: "ml-IN",
  Manglish: "ml-IN",
  Spanish: "es-ES",
  French: "fr-FR",
  German: "de-DE",
  Japanese: "ja-JP",
};

// Voices load asynchronously in most browsers — wait for them
function getVoices() {
  return new Promise((resolve) => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      resolve(voices);
      return;
    }
    // Voices not yet loaded — wait for the event
    window.speechSynthesis.addEventListener(
      "voiceschanged",
      () => resolve(window.speechSynthesis.getVoices()),
      { once: true }
    );
    // Safety timeout fallback after 2s
    setTimeout(() => resolve(window.speechSynthesis.getVoices()), 2000);
  });
}

export async function speakText(text, language = "English") {
  if (!("speechSynthesis" in window) || !text) return;

  window.speechSynthesis.cancel();

  const targetLangCode = languageVoiceMap[language] || "en-US";
  const langPrefix = targetLangCode.split("-")[0];

  const voices = await getVoices();

  // Priority: exact locale → language prefix → any available voice
  const matchingVoice =
    voices.find((v) => v.lang.replace("_", "-") === targetLangCode) ||
    voices.find((v) => v.lang.replace("_", "-").startsWith(langPrefix)) ||
    voices.find((v) => v.lang.startsWith(langPrefix));

  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = targetLangCode;
  speech.rate = 0.92;
  speech.pitch = 1.0;

  if (matchingVoice) {
    speech.voice = matchingVoice;
  }

  window.speechSynthesis.speak(speech);
}
