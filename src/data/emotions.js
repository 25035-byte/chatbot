export const emotions = {
  happy: { id: 'happy', emoji: '😁', label: 'Happy', hint: 'Delighted by your nonsense.' },
  angry: { id: 'angry', emoji: '😡', label: 'Angry', hint: 'Offended by a spoon.' },
  confused: { id: 'confused', emoji: '🤔', label: 'Confused', hint: 'Lost in his own theory.' },
  sleepy: { id: 'sleepy', emoji: '😴', label: 'Sleepy', hint: 'Dreaming of naps.' },
  surprised: { id: 'surprised', emoji: '😱', label: 'Surprised', hint: 'Startled by gravity.' },
  laughing: { id: 'laughing', emoji: '😂', label: 'Laughing', hint: 'Laughing at his own joke.' },
}

export const emotionList = Object.values(emotions)

export const getEmotion = (id) => emotions[id] ?? emotions.confused
