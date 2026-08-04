export const languageVoiceMap = {
  English: "en-US",
  Hindi: "hi-IN",
  Hinglish: "hi-IN",
  Malayalam: "ml-IN",
  Manglish: "ml-IN",
  Spanish: "es-ES",
  French: "fr-FR",
  German: "de-DE",
  Japanese: "ja-JP"
};

export function speakText(text, language = "English") {
  if (!("speechSynthesis" in window)) {
    console.warn("Speech synthesis is not supported in this browser.");
    return;
  }

  window.speechSynthesis.cancel();
  const speech = new SpeechSynthesisUtterance(text);
  const targetLangCode = languageVoiceMap[language] || "en-US";
  speech.lang = targetLangCode;

  const voices = window.speechSynthesis.getVoices();
  const langPrefix = targetLangCode.slice(0, 2);

  // Find exact voice match or matching language prefix voice
  const matchingVoice =
    voices.find(v => v.lang === targetLangCode || v.lang.replace('_', '-').startsWith(targetLangCode)) ||
    voices.find(v => v.lang.startsWith(langPrefix));

  if (matchingVoice) {
    speech.voice = matchingVoice;
  }

  speech.rate = 0.95;
  speech.pitch = 1.0;
  window.speechSynthesis.speak(speech);
}
