import { useEffect, useRef } from 'react'
import { MessageCircle, RotateCcw } from 'lucide-react'
import ChatInput from './ChatInput'
import ChatMessage from './ChatMessage'
import ChatbotAvatar from './ChatbotAvatar'
import DerailMeter from './DerailMeter'
import EmotionDisplay from './EmotionDisplay'
import LanguageSelector from './LanguageSelector'
import PersonalitySelector from './PersonalitySelector'
import { useLanguage } from '../hooks/useLanguage'

export default function ChatWindow({ chat }) {
  const scrollRef = useRef(null)
  const { language, text: ui } = useLanguage()
  const isRtl = language.dir === 'rtl'

  useEffect(() => {
    const node = scrollRef.current
    if (node) {
      node.scrollTop = node.scrollHeight
    }
  }, [chat.messages, chat.isThinking])

  const modeName =
    ui.personalities[chat.personalityId]?.name ?? chat.personality.name

  return (
    <div className="grid gap-5 lg:grid-cols-[290px_minmax(0,1fr)]">
      <aside className="glass rounded-[28px] p-5 lg:sticky lg:top-24 lg:self-start">
        <div className="flex flex-col items-center text-center">
          <ChatbotAvatar
            key={chat.effectCue?.id ?? 'idle'}
            emotion={chat.emotion}
            size="lg"
            effect={chat.effectCue?.effect}
          />
          <h2 className="mt-3 text-lg font-bold text-white">
            {ui.common.professor}
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            {ui.about.professorNote}
          </p>
        </div>

        <div className="mt-6 space-y-5">
          <LanguageSelector onChange={chat.changeLanguage} />
          <EmotionDisplay emotion={chat.emotion} onReact={chat.sendMessage} />
          <PersonalitySelector
            activeId={chat.personalityId}
            onSelect={chat.selectPersonality}
          />
          <DerailMeter value={chat.derail} />

          <button
            type="button"
            onClick={chat.resetChat}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
            {ui.chat.restart}
          </button>
        </div>
      </aside>

      <section className="glass flex h-[min(78vh,760px)] min-h-[560px] flex-col overflow-hidden rounded-[28px]">
        <header className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg">
              <MessageCircle className="h-5 w-5 text-white" />
            </span>
            <div>
              <h1 className="text-sm font-bold text-white">{ui.chat.cabinet}</h1>
              <p className="text-[11px] text-slate-400">
                {ui.chat.currentMode} {modeName}
              </p>
            </div>
          </div>
          <span className="hidden items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-400/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-fuchsia-200 sm:flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-fuchsia-400" />
            {ui.chat.live}
          </span>
        </header>

        <div
          ref={scrollRef}
          className="no-scrollbar flex-1 space-y-5 overflow-y-auto px-4 py-6 sm:px-6"
        >
          {chat.messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}

          {chat.isThinking && (
            <div className="message-in flex items-center gap-3">
              <ChatbotAvatar emotion="sleepy" size="sm" />
              <div
                className={`rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-slate-300 ${
                  isRtl ? 'rounded-tr-md' : 'rounded-tl-md'
                }`}
              >
                <span>{ui.chat.thinking}</span>
                <span className="ms-1 inline-flex gap-1">
                  <span className="typing-dot">.</span>
                  <span className="typing-dot">.</span>
                  <span className="typing-dot">.</span>
                </span>
              </div>
            </div>
          )}
        </div>

        <ChatInput onSend={chat.sendMessage} disabled={chat.isThinking} />
      </section>
    </div>
  )
}
