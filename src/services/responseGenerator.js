import { findEasterEgg } from '../data/easterEggs.js'
import { getPersonality } from '../data/personalities.js'
import { getUiText } from '../data/uiText.js'
import {
  callbackTemplates,
  categoryKeywords,
  confusionLinesByLanguage,
  derailsByLanguage,
  discoveriesByLanguage,
  responsePools,
  topicJumpsByLanguage,
} from '../data/responses.js'

const normalize = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u064b-\u065f\u0670]/g, '')

const hasKeyword = (text, keyword) => {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`(^|\\s)(?:ال)?${escaped}(\\s|$|[?!.,؟،])`, 'i').test(text)
}

export const detectCategory = (text) => {
  const normalized = normalize(text)

  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    if (keywords.some((keyword) => hasKeyword(normalized, normalize(keyword)))) {
      return category
    }
  }

  return 'default'
}

const pickFrom = (pool, usedResponses = []) => {
  const options = Array.isArray(pool) ? pool : [pool]
  const fresh = options.filter((option) => !usedResponses.includes(option))
  const source = fresh.length > 0 ? fresh : options
  return source[Math.floor(Math.random() * source.length)]
}

const moodByCategory = {
  greeting: 'happy',
  why: 'confused',
  how: 'confused',
  who: 'surprised',
  love: 'laughing',
  food: 'happy',
  work: 'angry',
  tech: 'confused',
  weather: 'sleepy',
  thanks: 'happy',
  goodbye: 'sleepy',
  meaning: 'confused',
  default: 'confused',
}

const moodBias = {
  philosopher: ['confused', 'happy'],
  crazy: ['surprised', 'laughing'],
  sarcastic: ['angry', 'laughing'],
  dramatic: ['surprised', 'angry'],
  lazy: ['sleepy', 'laughing'],
}

const pickEmotion = (category, personalityId) => {
  if (Math.random() < 0.35) {
    return pickFrom(moodBias[personalityId] ?? moodBias.philosopher)
  }

  return moodByCategory[category] ?? 'confused'
}

const buildCallback = (lastUserMessage, language) => {
  const clean = lastUserMessage.replace(/\s+/g, ' ').trim()
  const snippet = clean.length > 42 ? `${clean.slice(0, 39)}...` : clean
  const template =
    callbackTemplates[language] ?? callbackTemplates.en
  return template(snippet)
}

export const generateReply = ({
  text,
  personalityId = 'philosopher',
  language = 'ar',
  previousUserCount = 0,
  lastUserMessage = '',
  usedResponses = [],
}) => {
  const ui = getUiText(language)
  const egg = findEasterEgg(text)
  const personality = getPersonality(personalityId)
  const category = egg ? 'easter' : detectCategory(text)
  const pools = responsePools[language] ?? responsePools.en
  const pool = egg
    ? [
        egg.replies[language]?.[personality.id] ??
          egg.replies[language]?.default ??
          egg.replies.en?.default,
      ]
    : (pools[category]?.[personality.id] ??
      pools.default[personality.id] ??
      responsePools.en.default[personality.id])

  const derails = derailsByLanguage[language] ?? derailsByLanguage.en
  const discoveries = discoveriesByLanguage[language] ?? discoveriesByLanguage.en
  const topicJumps = topicJumpsByLanguage[language] ?? topicJumpsByLanguage.en
  const confusionLines =
    confusionLinesByLanguage[language] ?? confusionLinesByLanguage.en

  let body = pickFrom(pool, usedResponses)
  const additions = []

  if (!egg && Math.random() < 0.18) {
    body = `${pickFrom(confusionLines, usedResponses)} ${body}`
  }

  if (!egg && previousUserCount >= 2 && Math.random() < 0.22) {
    additions.push(buildCallback(lastUserMessage, language))
  }

  if (previousUserCount >= 1 && Math.random() < 0.65) {
    additions.push(pickFrom(derails, usedResponses))
  }

  if (previousUserCount >= 4 && Math.random() < 0.4) {
    additions.push(pickFrom(discoveries, usedResponses))
  }

  if (previousUserCount >= 6 && Math.random() < 0.3) {
    additions.push(pickFrom(topicJumps, usedResponses))
  }

  return {
    text: [body, ...additions].filter(Boolean).join(' '),
    signature: body,
    emotion: egg?.emotion ?? pickEmotion(category, personality.id),
    effect: egg?.effect ?? null,
    tag:
      ui.tags[egg?.tagKey ?? category] ??
      egg?.tag ??
      ui.tags.absurd,
    derailIncrease: egg ? 18 : 12 + Math.floor(Math.random() * 9),
  }
}

export default generateReply
