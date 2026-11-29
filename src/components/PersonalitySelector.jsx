import { personalities } from '../data/personalities'
import { useLanguage } from '../hooks/useLanguage'

export default function PersonalitySelector({ activeId, onSelect }) {
  const { text: ui } = useLanguage()

  return (
    <div>
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
        {ui.chat.personality}
      </p>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
        {personalities.map((personality) => {
          const isActive = personality.id === activeId
          const localized =
            ui.personalities[personality.id] ?? ui.personalities.philosopher

          return (
            <button
              key={personality.id}
              type="button"
              onClick={() => onSelect(personality.id)}
              aria-pressed={isActive}
              className={`group flex items-center gap-3 rounded-2xl border px-3 py-2.5 text-start transition-all duration-200 ${
                isActive
                  ? `${personality.chip} border-transparent shadow-lg`
                  : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.07]'
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${personality.gradient} text-base shadow-md`}
              >
                {personality.emoji}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-white">
                  {localized.name}
                </span>
                <span className="block truncate text-[11px] text-slate-400">
                  {localized.tagline}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
