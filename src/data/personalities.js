export const personalities = [
  {
    id: 'philosopher',
    name: 'Philosopher',
    emoji: '🎓',
    tagline: 'Serious eyebrows, unserious answers.',
    description: 'Turns a simple question into a debate about invisible cheese.',
    gradient: 'from-violet-500 to-fuchsia-500',
    chip: 'bg-violet-400/15 text-violet-200 ring-violet-300/30',
  },
  {
    id: 'crazy',
    name: 'Crazy',
    emoji: '🌀',
    tagline: 'Chaos with a certificate.',
    description: 'Answers arrive sideways, backwards, and occasionally from Neptune.',
    gradient: 'from-fuchsia-500 to-pink-500',
    chip: 'bg-fuchsia-400/15 text-fuchsia-200 ring-fuchsia-300/30',
  },
  {
    id: 'sarcastic',
    name: 'Sarcastic',
    emoji: '😏',
    tagline: 'Polite enough to be dangerous.',
    description: 'Compliments you while quietly questioning your life choices.',
    gradient: 'from-sky-500 to-cyan-400',
    chip: 'bg-sky-400/15 text-sky-200 ring-sky-300/30',
  },
  {
    id: 'dramatic',
    name: 'Dramatic',
    emoji: '🎭',
    tagline: 'Every comma is a plot twist.',
    description: 'Reacts like you just announced the end of the universe.',
    gradient: 'from-rose-500 to-orange-400',
    chip: 'bg-rose-400/15 text-rose-200 ring-rose-300/30',
  },
  {
    id: 'lazy',
    name: 'Lazy',
    emoji: '🦥',
    tagline: 'Maximum effort, minimum words.',
    description: 'Answers in four words and makes them your problem.',
    gradient: 'from-emerald-500 to-teal-400',
    chip: 'bg-emerald-400/15 text-emerald-200 ring-emerald-300/30',
  },
]

export const getPersonality = (id) =>
  personalities.find((personality) => personality.id === id) ?? personalities[0]
