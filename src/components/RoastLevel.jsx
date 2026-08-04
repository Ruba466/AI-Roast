import RoastLevelCard from "./RoastLevelCard";

const levels = [
    {
        title: "Friendly",
        icon: "😊",
        subtitle: "Light teasing"
    },
    {
        title: "Savage",
        icon: "😏",
        subtitle: "Brutal & funny"
    },
    {
        title: "Nuclear",
        icon: "☠️",
        subtitle: "No mercy"
    }
];

function RoastLevel({
    level,
    setLevel
}) {
    return (
        <div className="w-full">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Roast Level
            </label>
            <div className="grid grid-cols-3 gap-2.5">
                {levels.map((item) => (
                    <RoastLevelCard
                        key={item.title}
                        {...item}
                        selected={level === item.title}
                        onClick={() => setLevel(item.title)}
                    />
                ))}
            </div>
        </div>
    );
}

export default RoastLevel;