function ActionButton({ icon, text, onClick }) {
  return (
    <button
      onClick={onClick}
      className="
        flex
        items-center
        gap-2
        px-4
        py-2
        rounded-xl
        bg-white/5
        border
        border-white/10
        hover:bg-cyan-500/15
        hover:border-cyan-400
        transition-all
        duration-300
        text-white
        text-sm
      "
    >
      <span>{icon}</span>
      <span>{text}</span>
    </button>
  );
}

export default ActionButton;