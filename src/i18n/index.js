import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import en from './locales/en.json'
import hi from './locales/hi.json'
import it from './locales/it.json'
import de from './locales/de.json'
import la from './locales/la.json'

const resources = {
  en: { translation: en },
  hi: { translation: hi },
  it: { translation: it },
  de: { translation: de },
  la: { translation: la }
}

const storageKey = 'mayank-portfolio-language'

let savedLanguage = 'en'

try {
  savedLanguage = localStorage.getItem(storageKey) || 'en'
} catch {
  // English remains the default.
}

const language = Object.hasOwn(resources, savedLanguage)
  ? savedLanguage
  : 'en'

document.documentElement.lang = language

i18n.use(initReactI18next).init({
  resources,
  lng: language,
  fallbackLng: 'en',
  keySeparator: false,
  nsSeparator: false,
  interpolation: {
    escapeValue: false
  }
})

i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language

  try {
    localStorage.setItem(storageKey, language)
  } catch {
    // Language switching remains available.
  }
})

export default i18n
