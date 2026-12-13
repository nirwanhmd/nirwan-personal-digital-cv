import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { LanguageContext } from './language.js'
import { translator } from './messages.js'

function initialLanguage() {
  try { return localStorage.getItem('portfolio-language') === 'id' ? 'id' : 'en' }
  catch { return 'en' }
}

export default function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(initialLanguage)
  const previousScroll = useRef(null)
  const t = useMemo(() => translator(language), [language])

  function changeLanguage() {
    previousScroll.current = window.scrollY
    setLanguage(current => current === 'en' ? 'id' : 'en')
  }

  useLayoutEffect(() => {
    document.documentElement.lang = language
    try { localStorage.setItem('portfolio-language', language) } catch { /* Storage is optional. */ }
    if (previousScroll.current !== null) {
      window.scrollTo({ top: previousScroll.current, behavior: 'instant' })
      previousScroll.current = null
    }
  }, [language])

  return <LanguageContext.Provider value={{ language, changeLanguage, t }}>{children}</LanguageContext.Provider>
}
