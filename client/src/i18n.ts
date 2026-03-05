import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import es from './locales/es.json'
import pt from './locales/pt.json'

const STORAGE_KEY = 'simple-picker-locale'
const supportedLngs = ['en', 'es', 'pt'] as const
export type SupportedLocale = (typeof supportedLngs)[number]

function getStoredLocale(): SupportedLocale | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored && supportedLngs.includes(stored as SupportedLocale)) {
      return stored as SupportedLocale
    }
  } catch {
    /* ignore */
  }
  return null
}

export function saveLocale(lng: string): void {
  try {
    localStorage.setItem(STORAGE_KEY, lng)
  } catch {
    /* ignore */
  }
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    es: { translation: es },
    pt: { translation: pt },
  },
  lng: getStoredLocale() ?? 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

i18n.on('languageChanged', (lng) => {
  saveLocale(lng)
})
