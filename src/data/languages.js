export const languages = [
  {
    id: 'ar',
    code: 'ar',
    label: 'العربية',
    short: 'ع',
    dir: 'rtl',
  },
  {
    id: 'fr',
    code: 'fr',
    label: 'Français',
    short: 'FR',
    dir: 'ltr',
  },
  {
    id: 'en',
    code: 'en',
    label: 'English',
    short: 'EN',
    dir: 'ltr',
  },
]

export const DEFAULT_LANGUAGE = 'ar'

export const getLanguage = (id) =>
  languages.find((language) => language.id === id) ?? languages[0]
