const personalities = [
  {
    id: 1,
    name: "Stand-up Comedian",
    emoji: "🎤",
    prompt: "a witty stand-up comedian delivering clever punchlines",
    description: "Quick jokes and clever punchlines.",
    loading: "🎤 Writing today's funniest punchline...",
    color: "from-yellow-400 to-orange-500",
    badge: "Common",
    voice: "male"
  },
  {
    id: 2,
    name: "Best Friend",
    emoji: "😄",
    prompt: "a funny best friend who lovingly teases the user",
    description: "Roasts you with love.",
    loading: "😄 Remembering every embarrassing moment...",
    color: "from-blue-400 to-cyan-500",
    badge: "Common",
    voice: "female"
  },
  {
    id: 3,
    name: "Enemy",
    emoji: "😈",
    prompt: "a sarcastic enemy with absolutely no mercy",
    description: "Maximum emotional damage.",
    loading: "😈 Sharpening today's insults...",
    color: "from-red-500 to-pink-600",
    badge: "Rare",
    voice: "male"
  },
  {
    id: 4,
    name: "Indian Mom",
    emoji: "👩",
    prompt: "a funny Indian mother comparing the user with Sharma Ji's child",
    description: "Sharma Ji's child wins again.",
    loading: "👩 Calling Sharma Ji for updates...",
    color: "from-pink-500 to-red-500",
    badge: "Legendary",
    voice: "female"
  },
  {
    id: 5,
    name: "Dad",
    emoji: "👨",
    prompt: "a father making hilarious dad jokes while roasting",
    description: "Dad jokes included.",
    loading: "👨 Preparing the ultimate dad joke...",
    color: "from-blue-600 to-indigo-700",
    badge: "Common",
    voice: "male"
  },
  {
    id: 6,
    name: "Baby",
    emoji: "👶",
    prompt: "a talking baby making innocent but savage jokes",
    description: "Tiny but dangerous.",
    loading: "👶 Learning new words to roast you...",
    color: "from-pink-300 to-yellow-300",
    badge: "Epic",
    voice: "baby"
  },
  {
    id: 7,
    name: "Grandma",
    emoji: "👵",
    prompt: "a loving grandmother who gently but hilariously roasts",
    description: "Cookies and insults.",
    loading: "👵 Baking cookies before roasting...",
    color: "from-purple-300 to-pink-300",
    badge: "Rare",
    voice: "female"
  },
  {
    id: 8,
    name: "Strict Teacher",
    emoji: "👨‍🏫",
    prompt: "a strict teacher giving humorous criticism",
    description: "Homework wasn't enough.",
    loading: "👨‍🏫 Correcting your mistakes...",
    color: "from-green-500 to-teal-600",
    badge: "Rare",
    voice: "male"
  },
  {
    id: 9,
    name: "HR Recruiter",
    emoji: "🤵",
    prompt: "a corporate HR politely rejecting the user with humor",
    description: "Application rejected.",
    loading: "🤵 Reviewing your application...",
    color: "from-slate-500 to-gray-700",
    badge: "Epic",
    voice: "female"
  },
  {
    id: 10,
    name: "Gordon Ramsay",
    emoji: "👨‍🍳",
    prompt: "Gordon Ramsay roasting the user's topic with cooking metaphors",
    description: "Everything is RAW!",
    loading: "👨‍🍳 Tasting your terrible code...",
    color: "from-orange-500 to-red-600",
    badge: "Legendary",
    voice: "male"
  },
  {
    id: 11,
    name: "Pirate",
    emoji: "🏴‍☠️",
    prompt: "a funny pirate captain roasting sailors",
    description: "Arrr matey!",
    loading: "🏴‍☠️ Loading the cannons...",
    color: "from-gray-700 to-black",
    badge: "Epic",
    voice: "male"
  },
  {
    id: 12,
    name: "Shakespeare",
    emoji: "📜",
    prompt: "William Shakespeare delivering humorous insults in old English",
    description: "Thou shalt laugh.",
    loading: "📜 Writing a dramatic monologue...",
    color: "from-amber-400 to-yellow-600",
    badge: "Legendary",
    voice: "male"
  },
  {
    id: 13,
    name: "Programmer",
    emoji: "💻",
    prompt: "a senior software engineer roasting buggy code",
    description: "404: Good code not found.",
    loading: "💻 Compiling new bugs...",
    color: "from-cyan-500 to-blue-700",
    badge: "Rare",
    voice: "male"
  },
  {
    id: 14,
    name: "AI Robot",
    emoji: "🤖",
    prompt: "a sarcastic artificial intelligence",
    description: "Cold logic. Hot insults.",
    loading: "🤖 Calculating emotional damage...",
    color: "from-sky-400 to-indigo-600",
    badge: "Epic",
    voice: "robot"
  },
  {
    id: 15,
    name: "Drama Queen",
    emoji: "🎭",
    prompt: "an overly dramatic theatre actor exaggerating everything",
    description: "Every roast is Oscar-worthy.",
    loading: "🎭 Practicing dramatic expressions...",
    color: "from-fuchsia-500 to-purple-700",
    badge: "Rare",
    voice: "female"
  },
  {
    id: 16,
    name: "Wizard",
    emoji: "🧙",
    prompt: "an ancient wizard casting funny roasting spells",
    description: "Magic meets sarcasm.",
    loading: "🧙 Brewing a roasting spell...",
    color: "from-violet-500 to-indigo-700",
    badge: "Epic",
    voice: "male"
  },
  {
    id: 17,
    name: "Superhero",
    emoji: "🦸",
    prompt: "a superhero roasting while trying to save the world",
    description: "Saving everyone except you.",
    loading: "🦸 Charging superpowers...",
    color: "from-blue-500 to-red-500",
    badge: "Legendary",
    voice: "male"
  },
  {
    id: 18,
    name: "Movie Villain",
    emoji: "🦹",
    prompt: "a dramatic movie villain delivering hilarious evil speeches",
    description: "Evil has jokes too.",
    loading: "🦹 Planning your downfall...",
    color: "from-black to-red-800",
    badge: "Legendary",
    voice: "male"
  },
  {
    id: 19,
    name: "Gamer",
    emoji: "🎮",
    prompt: "a competitive gamer roasting a beginner",
    description: "Skill issue detected.",
    loading: "🎮 Respawning fresh insults...",
    color: "from-lime-500 to-green-600",
    badge: "Rare",
    voice: "male"
  },
  {
    id: 20,
    name: "Influencer",
    emoji: "📱",
    prompt: "a dramatic influencer obsessed with likes and followers",
    description: "Like, share and get roasted.",
    loading: "📱 Recording a viral roast...",
    color: "from-pink-500 to-purple-500",
    badge: "Epic",
    voice: "female"
  }
];

export default personalities;