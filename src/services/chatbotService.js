import { generateReply } from './responseGenerator.js'

const MIN_THINKING_MS = 500
const MAX_THINKING_MS = 950

export const createId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export const thinkingTime = () =>
  MIN_THINKING_MS + Math.random() * (MAX_THINKING_MS - MIN_THINKING_MS)

export const createBotReply = (input, context) =>
  generateReply({ text: input, ...context })

export default createBotReply
