function Hero() {
  return (
    <header className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 mb-4 border-b border-white/10">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-600 flex items-center justify-center text-xl shadow-lg shadow-cyan-500/20 animate-pulse">
          🔥
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2">
            AI Roast Me
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-400/20">
              v2.0
            </span>
          </h1>
          <p className="text-xs text-slate-400 font-medium">
            20 AI Personalities • Unlimited Savage Teasing 
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="font-semibold text-emerald-400">Groq Llama 3.3</span> Ready
        </span>
      </div>
    </header>
  );
}

export default Hero;