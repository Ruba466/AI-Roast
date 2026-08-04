function RoastInput({ input, setInput, roastMe }) {

  return (

    <div className="w-full">

      <div className="flex items-center justify-between mb-1.5">
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
          Tell us something about yourself
        </label>
        <span className="text-[11px] text-slate-500 font-mono">
          {input.length}/280
        </span>
      </div>

      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}

        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            roastMe();
          }
        }}

        maxLength={280}
        className="
          w-full
          h-24 sm:h-28
          rounded-2xl
          bg-white/5 hover:bg-white/[0.07]
          border border-white/10
          focus:border-cyan-400 focus:bg-white/10
          focus:ring-2 focus:ring-cyan-400/20
          text-white text-sm
          p-3.5
          outline-none
          transition-all duration-200
          resize-none
          placeholder-slate-500
        "

        placeholder="Example: I keep forgetting semicolons and push to production on Friday..."
      />

      <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-400">
        <span>💡 <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-cyan-300 font-mono text-[10px]">Enter</kbd> to generate • <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-cyan-300 font-mono text-[10px]">Shift + Enter</kbd> for line</span>
      </div>

    </div>

  );

}

export default RoastInput;