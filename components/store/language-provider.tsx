'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'

import type { Locale } from '@/types/store'

type LanguageContextValue = {
  locale: Locale
  isArabic: boolean
  setLocale: (locale: Locale) => void
  toggleLocale: () => void
}

const LANGUAGE_STORAGE_KEY = 'daher-store-locale'

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>('ar')

  useEffect(() => {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
    if (stored === 'ar' || stored === 'en') {
      setLocale(stored)
    }
  }, [])

  useEffect(() => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, locale)

    document.documentElement.lang = locale
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
  }, [locale])

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      isArabic: locale === 'ar',
      setLocale,
      toggleLocale: () => setLocale((current) => (current === 'en' ? 'ar' : 'en')),
    }),
    [locale],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used inside LanguageProvider')
  }

  return context
}
