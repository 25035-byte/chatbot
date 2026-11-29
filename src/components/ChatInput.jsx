import { useState } from 'react'
import { Send, Sparkles } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'

export default function ChatInput({ onSend, disabled = false }) {
  const [value, setValue] = useState('')
  const { language, text: ui } = useLanguage()
  const isRtl = language.dir === 'rtl'

  const handleSubmit = (event) => {
    event.preventDefault()
    if (disabled || !value.trim()) return

    onSend(value)
    setValue('')
  }

  const handleSuggestion = (suggestion) => {
    if (disabled) return
    onSend(suggestion)
  }

  return (
    <form onSubmit={handleSubmit} className="border-t border-white/10 p-4">
      <div className="mb-3 flex flex-wrap gap-2">
        {ui.input.suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            disabled={disabled}
            onClick={() => handleSuggestion(suggestion)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-slate-300 transition hover:border-fuchsia-400/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Sparkles className="h-3 w-3 text-fuchsia-300" />
            <span className={suggestion.startsWith('/') ? 'dir-ltr' : ''}>
              {suggestion}
            </span>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 p-1.5 ps-4 transition focus-within:border-fuchsia-400/50">
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          disabled={disabled}
          placeholder={ui.input.placeholder}
          aria-label={ui.input.ariaMessage}
          className={`min-w-0 flex-1 bg-transparent py-2.5 text-sm text-white outline-none placeholder:text-slate-500 disabled:opacity-50 ${
            isRtl ? 'text-right' : 'text-left'
          }`}
        />
        <button
          type="submit"
          disabled={disabled || !value.trim()}
          aria-label={ui.input.ariaSend}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-fuchsia-900/40 transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </form>
  )
}
