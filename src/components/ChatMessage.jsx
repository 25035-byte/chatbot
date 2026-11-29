import ChatbotAvatar from './ChatbotAvatar'
import { getEmotion } from '../data/emotions'
import { useLanguage } from '../hooks/useLanguage'

const formatTime = (timestamp) =>
  new Date(timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })

export default function ChatMessage({ message }) {
  const isBot = message.role === 'bot'
  const emotion = getEmotion(message.emotion)
  const { language, text: ui } = useLanguage()
  const isRtl = language.dir === 'rtl'

  return (
    <div
      className={`message-in flex gap-3 ${isBot ? 'justify-start' : 'justify-end'}`}
    >
      {isBot && (
        <ChatbotAvatar
          emotion={message.emotion}
          size="sm"
          className="mt-1 shrink-0"
        />
      )}

      <div className="max-w-[min(86%,540px)]">
        <div
          className={`rounded-3xl border px-4 py-3 shadow-lg backdrop-blur-xl ${
            isBot
              ? isRtl
                ? 'rounded-tr-md border-white/10 bg-white/[0.07]'
                : 'rounded-tl-md border-white/10 bg-white/[0.07]'
              : isRtl
                ? 'rounded-tl-md border-fuchsia-400/30 bg-gradient-to-br from-violet-600/80 to-fuchsia-600/70'
                : 'rounded-tr-md border-fuchsia-400/30 bg-gradient-to-br from-violet-600/80 to-fuchsia-600/70'
          }`}
        >
          {isBot && (
            <div className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-fuchsia-300">
              <span className="text-sm leading-none">{emotion.emoji}</span>
              <span>{message.tag ?? ui.tags.absurd}</span>
            </div>
          )}
          <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-slate-100">
            {message.text}
          </p>
        </div>
        <p
          className={`mt-1.5 px-2 text-[10px] text-slate-500 ${
            isBot
              ? isRtl
                ? 'text-right'
                : 'text-left'
              : isRtl
                ? 'text-left'
                : 'text-right'
          }`}
        >
          {isBot ? "CHAT'FOU" : 'Ahmed'} · {formatTime(message.createdAt)}
        </p>
      </div>

      {!isBot && (
        <div className="mt-1 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-sky-400/30 bg-gradient-to-br from-sky-500/70 to-indigo-600/70 text-lg font-bold text-white shadow-lg">
          A
        </div>
      )}
    </div>
  )
}
