function RoastLevelCard({
    icon,
    title,
    subtitle,
    selected,
    onClick,
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`
                relative
                flex flex-col items-center justify-center
                p-2.5 sm:p-3
                rounded-xl
                transition-all duration-200
                border text-center
                outline-none focus:outline-none
                ${
                    selected
                        ? "border-cyan-400 bg-cyan-500/15 shadow-md shadow-cyan-500/20 ring-1 ring-cyan-400/50"
                        : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20"
                }
            `}
        >
            <div className="flex items-center gap-1.5 mb-1">
                <span className="text-xl">{icon}</span>
                <span className="text-xs font-bold text-white tracking-wide">{title}</span>
            </div>
            <span className="text-[10px] text-slate-400 font-medium leading-none">
                {subtitle}
            </span>
        </button>
    );
}

export default RoastLevelCard;