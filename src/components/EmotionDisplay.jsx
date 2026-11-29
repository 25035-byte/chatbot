import { emotionList, getEmotion } from '../data/emotions'
import { useLanguage } from '../hooks/useLanguage'

export default function EmotionDisplay({ emotion, onReact }) {
  const current = getEmotion(emotion)
  const { text: ui } = useLanguage()
  const currentText = ui.emotions[current.id] ?? ui.emotions.confused

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{current.emoji}</span>
        <div>
          <p className="text-sm font-semibold text-white">
            {ui.chat.mood} {currentText.label}
          </p>
          <p className="text-[11px] text-slate-400">{currentText.hint}</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {emotionList.map((item) => {
          const itemText = ui.emotions[item.id] ?? ui.emotions.confused

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onReact(item.emoji)}
              aria-label={`${ui.chat.mood} ${itemText.label}`}
              title={itemText.label}
              className={`flex h-8 w-8 items-center justify-center rounded-lg border text-sm transition-all hover:scale-110 ${
                item.id === current.id
                  ? 'border-fuchsia-400/60 bg-fuchsia-400/15'
                  : 'border-white/10 bg-white/[0.03] hover:border-white/30'
              }`}
            >
              {item.emoji}
            </button>
          )
        })}
      </div>
    </div>
  )
}
