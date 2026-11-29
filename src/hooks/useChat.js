import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { getLanguage } from '../data/languages'
import { getPersonality } from '../data/personalities'
import { getUiText } from '../data/uiText'
import {
  createBotReply,
  createId,
  thinkingTime,
} from '../services/chatbotService'
import { useLanguage } from './useLanguage'
import { useLocalStorage } from './useLocalStorage'

const welcomeMessage = (languageId = 'ar') => {
  const ui = getUiText(languageId)

  return {
    id: createId(),
    role: 'bot',
    text: ui.chat.welcome,
    emotion: 'confused',
    tag: ui.tags.firstContact,
    effect: null,
    createdAt: Date.now(),
  }
}

export function useChat() {
  const { languageId, selectLanguage: setContextLanguage } = useLanguage()
  const [storedMessages, setMessages] = useLocalStorage(
    'chatfou:messages',
    () => [welcomeMessage(languageId)],
  )
  const fallbackMessages = useMemo(
    () => [welcomeMessage(languageId)],
    [languageId],
  )
  const messages = Array.isArray(storedMessages) ? storedMessages : fallbackMessages
  const [personalityId, setPersonalityId] = useLocalStorage(
    'chatfou:personality',
    'philosopher',
  )
  const [derail, setDerail] = useLocalStorage('chatfou:derail', 8)
  const [emotion, setEmotion] = useState('confused')
  const [isThinking, setIsThinking] = useState(false)
  const [effectCue, setEffectCue] = useState(null)
  const timerRef = useRef(null)
  const usedResponsesRef = useRef([])

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const sendMessage = useCallback(
    (rawText) => {
      const text = rawText.trim()
      if (!text || isThinking) return

      const previousUsers = messages.filter((message) => message.role === 'user')
      const lastUserMessage = previousUsers[previousUsers.length - 1]?.text ?? ''
      const userMessage = {
        id: createId(),
        role: 'user',
        text,
        createdAt: Date.now(),
      }

      setMessages((previous) => [...previous, userMessage])
      setIsThinking(true)

      timerRef.current = window.setTimeout(() => {
        const reply = createBotReply(text, {
          personalityId,
          language: languageId,
          previousUserCount: previousUsers.length,
          lastUserMessage,
          usedResponses: usedResponsesRef.current,
        })

        usedResponsesRef.current = [
          ...usedResponsesRef.current,
          reply.signature,
        ].slice(-20)

        const botMessage = {
          id: createId(),
          role: 'bot',
          text: reply.text,
          emotion: reply.emotion,
          tag: reply.tag,
          effect: reply.effect,
          createdAt: Date.now(),
        }

        setMessages((previous) => [...previous, botMessage])
        setEmotion(reply.emotion)
        setDerail((previous) =>
          Math.min(100, Number(previous || 0) + reply.derailIncrease),
        )

        if (reply.effect) {
          setEffectCue({ effect: reply.effect, id: botMessage.id })
        }

        setIsThinking(false)
      }, thinkingTime())
    },
    [isThinking, languageId, messages, personalityId, setDerail, setMessages],
  )

  const selectPersonality = useCallback(
    (id) => {
      const personality = getPersonality(id)
      if (personality.id === personalityId) return

      const ui = getUiText(languageId)
      const localizedName = ui.personalities[personality.id]?.name ?? personality.name

      setPersonalityId(personality.id)
      setEmotion('surprised')

      setMessages((previous) => [
        ...previous,
        {
          id: createId(),
          role: 'bot',
          text: ui.chat.personalitySwitch(localizedName),
          emotion: 'surprised',
          tag: ui.tags.modeSwitch,
          effect: null,
          createdAt: Date.now(),
        },
      ])

      setEffectCue({ effect: 'spin', id: createId() })
    },
    [languageId, personalityId, setMessages, setPersonalityId],
  )

  const changeLanguage = useCallback(
    (id) => {
      const nextLanguage = getLanguage(id)
      if (nextLanguage.id === languageId) return

      const ui = getUiText(nextLanguage.id)

      setContextLanguage(nextLanguage.id)
      setEmotion('surprised')

      setMessages((previous) => [
        ...previous,
        {
          id: createId(),
          role: 'bot',
          text: ui.chat.languageSwitch,
          emotion: 'surprised',
          tag: ui.tags.languageSwitch,
          effect: null,
          createdAt: Date.now(),
        },
      ])

      setEffectCue({ effect: 'spin', id: createId() })
    },
    [languageId, setContextLanguage, setMessages],
  )

  const resetChat = useCallback(() => {
    window.clearTimeout(timerRef.current)
    usedResponsesRef.current = []
    setMessages([welcomeMessage(languageId)])
    setDerail(8)
    setEmotion('confused')
    setEffectCue(null)
    setIsThinking(false)
  }, [languageId, setDerail, setMessages])

  return {
    messages,
    personalityId,
    personality: getPersonality(personalityId),
    emotion,
    derail: Number.isFinite(Number(derail)) ? Number(derail) : 8,
    isThinking,
    effectCue,
    languageId,
    sendMessage,
    selectPersonality,
    changeLanguage,
    resetChat,
  }
}

export default useChat
