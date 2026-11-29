import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ChatWindow from '../components/ChatWindow'
import { personalities } from '../data/personalities'
import useChat from '../hooks/useChat'
import { useLanguage } from '../hooks/useLanguage'

export default function Chat() {
  const chat = useChat()
  const { text: ui } = useLanguage()
  const [searchParams] = useSearchParams()
  const mode = searchParams.get('mode')
  const { personalityId, selectPersonality } = chat

  useEffect(() => {
    const isValidMode = personalities.some(
      (personality) => personality.id === mode,
    )

    if (isValidMode && mode !== personalityId) {
      selectPersonality(mode)
    }
  }, [mode, personalityId, selectPersonality])

  return (
    <main className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-fuchsia-300">
          {ui.chat.chamber}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
          {ui.chat.ask}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">{ui.chat.intro}</p>
      </div>

      <ChatWindow chat={chat} />
    </main>
  )
}
