import personalities from "../data/personalities";

function PersonalitySelector({ personality, setPersonality }) {

  function handleSurprise() {
    const random =
      personalities[Math.floor(Math.random() * personalities.length)];

    setPersonality(random);
  }

  return (
    <div className="mt-8">

      <h2 className="text-xl font-bold text-cyan-300 mb-4">
        Choose Your Roaster
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

        {personalities.map((item) => (

          <div
            key={item.id}
            onClick={() => setPersonality(item)}
            className={`
              cursor-pointer
              rounded-xl
              p-4
              transition-all
              duration-300
              hover:scale-105
              bg-gradient-to-br
              ${item.color}
              ${
                personality.id === item.id
                  ? "ring-4 ring-cyan-300"
                  : ""
              }
            `}
          >

            <div className="text-3xl">

              {item.emoji}

            </div>

            <h3 className="font-bold mt-2">

              {item.name}

            </h3>

            <p className="text-xs mt-1">

              {item.description}

            </p>

            <span className="text-[10px] bg-black/30 px-2 py-1 rounded-full inline-block mt-2">

              {item.badge}

            </span>

          </div>

        ))}

        <div
          onClick={handleSurprise}
          className="
            cursor-pointer
            rounded-xl
            p-4
            border-2
            border-dashed
            border-cyan-300
            flex
            flex-col
            justify-center
            items-center
            hover:scale-105
            transition-all
          "
        >

          <div className="text-4xl">

            🎲

          </div>

          <p className="mt-2">

            Surprise Me

          </p>

        </div>

      </div>

    </div>
  );
}

export default PersonalitySelector;