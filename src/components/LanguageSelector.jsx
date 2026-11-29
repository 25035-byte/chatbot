import { Languages } from 'lucide-react'
import { languages } from '../data/languages'
import { useLanguage } from '../hooks/useLanguage'

export default function LanguageSelector({ onChange }) {
  const { languageId, text } = useLanguage()

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          {text.chat.language}
        </p>
        <Languages className="h-3.5 w-3.5 text-slate-500" />
      </div>
      <div className="flex gap-1 rounded-2xl border border-white/10 bg-black/20 p-1">
        {languages.map((language) => {
          const isActive = language.id === languageId

          return (
            <button
              key={language.id}
              type="button"
              onClick={() => onChange(language.id)}
              aria-pressed={isActive}
              className={`flex-1 rounded-xl px-2 py-1.5 text-[11px] font-semibold transition ${
                isActive
                  ? 'bg-white/10 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {language.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
