import { useEffect, useState } from "react";

function TypingRoast({ text }) {

  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {

    setDisplayedText("");

    let index = 0;

    const interval = setInterval(() => {

      setDisplayedText(text.slice(0, index + 1));

      index++;

      if (index >= text.length) {
        clearInterval(interval);
      }

    }, 25);

    return () => clearInterval(interval);

  }, [text]);

  return (
    <p className="text-white mt-3 whitespace-pre-wrap">
      {displayedText}
    </p>
  );
}

export default TypingRoast;