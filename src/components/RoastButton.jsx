function RoastButton({ roastMe, loading }) {
  return (
    <button
      type="button"
      onClick={roastMe}
      disabled={loading}
      className={`
        relative w-full overflow-hidden
        rounded-2xl py-3.5 sm:py-4
        text-base sm:text-lg font-bold text-white
        bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600
        hover:from-cyan-400 hover:via-sky-400 hover:to-indigo-500
        active:scale-[0.98]
        shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40
        transition-all duration-200
        disabled:opacity-60 disabled:cursor-not-allowed
        flex items-center justify-center gap-2.5
        outline-none focus:outline-none focus:ring-2 focus:ring-cyan-400/50
      `}
    >
      {loading ? (
        <>
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          <span>Cooking up a roast...</span>
        </>
      ) : (
        <>
          <span className="text-xl animate-bounce">🔥</span>
          <span>Generate Roast</span>
        </>
      )}
    </button>
  );
}

export default RoastButton;