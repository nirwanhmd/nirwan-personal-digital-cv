import { ArrowUp, ArrowUpRight, Download, Globe, Pause, Play, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/language.js'

const baseLinks = [
  ['home', 'Home'], ['about', 'About'], ['education', 'Education'], ['skills', 'Skills'],
  ['experience', 'Experience'], ['projects', 'Projects'], ['certificates', 'Certificates'],
]

export function navigationLinks(showAchievements, showHobbies, t) {
  return [
    ...baseLinks,
    ...(showAchievements ? [['achievements', 'Achievements']] : []),
    ...(showHobbies ? [['hobbies', 'Beyond Engineering']] : []),
    ['contact', 'Contact'],
  ].map(([id, label]) => [id, t(label)])
}

export function Monogram({ name }) {
  const words = name.split(/\s+/)
  const initials = words.length > 1 ? words[0][0] + words.at(-1)[0] : words[0].slice(0, 2)
  return <span className="monogram" aria-hidden="true">{initials}<span>.</span></span>
}

export function Navigation({ links, name, cv, paused, reduced, onPause, active, progressRef }) {
  const { language, changeLanguage, t } = useLanguage()
  const languageLabel = t('Switch language to {language}', {
    language: language === 'en' ? 'Bahasa Indonesia' : 'English',
  })
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
  const [expanded, setExpanded] = useState(false)
  const menuButton = useRef(null)
  const navigation = useRef(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('portfolio-theme', theme) } catch { /* Storage is optional. */ }
  }, [theme])

  useEffect(() => {
    if (!expanded) return
    const list = navigation.current
    const link = list?.querySelector('[aria-current="location"]') ?? list?.querySelector('a')
    link?.focus()
  }, [expanded])

  function followSection(id) {
    if (expanded) document.getElementById(id)?.focus({ preventScroll: true })
    setExpanded(false)
  }

  function handleMenuKeys(event) {
    if (expanded && event.key === 'Escape') {
      setExpanded(false)
      menuButton.current?.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={handleMenuKeys}>
      <a className="skip-link" href="#main">{t('Skip to content')}</a>
      <div className="nav-shell">
        <a className="wordmark" href="#home" aria-label={t('{name}, home', { name })}><Monogram name={name} /></a>
        <nav ref={navigation} id="primary-navigation" className={'primary-nav' + (expanded ? ' is-open' : '')} aria-label={t('Main navigation')}>
          {links.map(([id, label]) => (
            <a key={id} href={'#' + id} onClick={() => followSection(id)} aria-current={active === id ? 'location' : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-controls">
          {cv.url && <a className="nav-cv" href={cv.url} download aria-label={t('Download CV from navigation')}><span>{t('Download CV')}</span><Download size={14} aria-hidden="true" /></a>}
          <button className="icon-button" type="button" onClick={onPause} disabled={reduced}
            aria-label={t(reduced ? 'Reduced motion enabled' : paused ? 'Resume animations' : 'Pause animations')}
            title={t(reduced ? 'Reduced motion enabled' : paused ? 'Resume animations' : 'Pause animations')}>
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
          <button className="icon-button" type="button"
            aria-label={t(theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme')}
            onClick={() => setTheme(current => current === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
          </button>
          <button className="icon-button language-toggle" type="button" onClick={changeLanguage}
            aria-label={languageLabel} title={languageLabel}>
            <Globe size={16} aria-hidden="true" /> <span>{language.toUpperCase()}</span>
          </button>
          <button className="icon-button menu-toggle" ref={menuButton} type="button"
            aria-label={t(expanded ? 'Close menu' : 'Open menu')} aria-expanded={expanded}
            aria-controls="primary-navigation" onClick={() => setExpanded(value => !value)}>
            {expanded ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
        <span className="scroll-progress" ref={progressRef} aria-hidden="true" />
      </div>
    </header>
  )
}

export function Footer({ links, socialLinks, footerText, name }) {
  const { t } = useLanguage()
  return (
    <footer className="site-footer">
      <div className="footer-identity">
        <a className="wordmark" href="#home" aria-label={t('Go to home')}><Monogram name={name} /></a>
        <p>{footerText || name + ' · ' + t('Personal Portfolio')}</p>
      </div>
      <nav aria-label={t('Footer navigation')}>
        {links.filter(([id]) => ['about', 'projects', 'hobbies', 'contact'].includes(id)).map(([id, label]) => <a href={'#' + id} key={id}>{label}</a>)}
        {socialLinks.map(link => <a href={link.url} key={link.url}>{link.label}<ArrowUpRight size={14} aria-hidden="true" /></a>)}
      </nav>
      <a className="text-link back-to-top" href="#home">{t('Back to top')} <ArrowUp size={16} aria-hidden="true" /></a>
    </footer>
  )
}
