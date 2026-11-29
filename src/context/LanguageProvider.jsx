import { useCallback, useEffect, useMemo } from 'react'
import { getLanguage } from '../data/languages.js'
import { getUiText } from '../data/uiText.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { LanguageContext } from './languageContext.js'

export function LanguageProvider({ children }) {
  const [languageId, setLanguageId] = useLocalStorage('chatfou:language', 'ar')
  const language = getLanguage(languageId)
  const text = getUiText(language.id)

  useEffect(() => {
    document.documentElement.lang = language.code
    document.documentElement.dir = language.dir
    document.title = text.metaTitle

    const description = document.querySelector('meta[name="description"]')
    if (description) {
      description.setAttribute('content', text.metaDescription)
    }
  }, [language.code, language.dir, text.metaDescription, text.metaTitle])

  const selectLanguage = useCallback(
    (id) => {
      setLanguageId(getLanguage(id).id)
    },
    [setLanguageId],
  )

  const value = useMemo(
    () => ({
      languageId: language.id,
      language,
      text,
      selectLanguage,
    }),
    [language, selectLanguage, text],
  )

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}

export default LanguageProvider
