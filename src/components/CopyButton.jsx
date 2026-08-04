import { useState } from "react";

function CopyButton({ text }) {

  const [copied, setCopied] = useState(false);

  async function copyText() {

    await navigator.clipboard.writeText(text);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);

  }

  return (
    <button
      onClick={copyText}
      className="mt-4 bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-lg text-white"
    >
      {copied ? "✅ Copied!" : "📋 Copy Roast"}
    </button>
  );
}

export default CopyButton;