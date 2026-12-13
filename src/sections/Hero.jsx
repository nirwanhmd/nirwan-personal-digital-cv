import { ArrowRight, ChevronRight, Download, MapPin } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Monogram } from '../components/Navigation.jsx'
import { ExternalLink, MediaImage, Paragraphs } from '../components/Shared.jsx'
import { ParticleWave, Torus } from '../components/HeroCanvas.jsx'
import { useLanguage } from '../i18n/language.js'

const traces = [
  'M990 4 935 59H775l-32 32H615', 'M1028 0 954 74H833l-33 33h-98',
  'M1440 85h-102l-37 37h-100l-62 62h-82', 'M1440 99h-98l-38 38h-98l-63 63h-66',
  'M1440 113h-93l-38 38h-98l-61 61h-47', 'M1440 127h-88l-40 40h-93l-64 64h-69',
  'M0 38h43l27-27h100', 'M0 52h47l27-27h78', 'M0 66h53l26-26h52',
]
function Circuits() {
  return <svg className="signal-traces" viewBox="0 0 1440 480" preserveAspectRatio="none" fill="none" aria-hidden="true">
    {traces.map((d,i) => <g key={d}><path d={d} /><path className="signal-pulse" d={d} pathLength="100" style={{ animationDelay: -i * 0.95 + 's' }} />
      {i%3===0 && <path className="signal-packet" d={d} pathLength="100" style={{ animationDelay: -i*.95+'s' }} />}</g>)}
    {[[775,59],[1219,167],[1196,122],[170,11],[1094,231]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="2.7" />)}
  </svg>
}

function Typewriter({ phrases, paused }) {
  const [typed, setTyped] = useState('')
  useEffect(() => {
    if (paused || !phrases.length) return
    let index = 0, letters = 0, deleting = false, timer
    function tick() {
      const phrase = Array.from(phrases[index])
      letters += deleting ? -1 : 1
      setTyped(phrase.slice(0, letters).join(''))
      let delay = deleting ? 34 : 78
      if (letters >= phrase.length) { deleting = true; delay = 1500 }
      if (letters === 0) { index = (index + 1) % phrases.length; deleting = false; delay = 240 }
      timer = window.setTimeout(tick, delay)
    }
    tick()
    return () => clearTimeout(timer)
  }, [phrases, paused])
  if (!phrases.length) return null
  return <div className="type-line" aria-hidden="true"><ChevronRight size={19} />
    <div className="type-slot">{phrases.map(phrase => <span key={phrase} className="type-size">{phrase}</span>)}
      <span className="typed">{paused ? phrases[0] : typed}<i /></span></div>
  </div>
}

const entrance = { initial: { opacity: 0, y: 16 }, ready: { opacity: 1, y: 0 } }

export default function Hero({ profile, interests, contact, cv, paused }) {
  const { language, t } = useLanguage()
  const pointer = useRef(0.5)
  const words = profile.name.split(/\s+/)
  const last = words.length > 1 ? words.pop() : ''
  const links = [...new Map([...contact.links, ...profile.links].map(link => [link.url, link])).values()]
  return <section id="home" className="hero" aria-labelledby="hero-name" tabIndex={-1}
    onPointerMove={event => {
      if (paused || event.pointerType !== 'mouse') return
      const rect = event.currentTarget.getBoundingClientRect()
      pointer.current = (event.clientX - rect.left) / rect.width
      event.currentTarget.style.setProperty('--light-x', pointer.current * 100 + '%')
    }}>
    <div className="hero-backdrop" aria-hidden="true"><Circuits /></div>
    <ParticleWave paused={paused} pointer={pointer} />
    <div className="hero-grid">
      <motion.div className="hero-copy" initial={paused ? false : 'initial'} animate="ready" transition={{ staggerChildren: 0.09 }}>
        <motion.div variants={entrance}><p className="eyebrow">{t('Personal portfolio')}</p>
          <h1 id="hero-name">{words.join(' ')}{last && <> <span>{last}</span></>}</h1></motion.div>
        <motion.div className="hero-introduction" variants={entrance}>
          {profile.tagline && <p className="hero-tagline">{profile.tagline}</p>}
          <Typewriter key={language} phrases={interests} paused={paused} />
          {profile.summary && <div className="hero-summary"><Paragraphs value={profile.summary} /></div>}
        </motion.div>
        <motion.div variants={entrance}><div className="actions">
          <a className="button primary-button" href="#projects">{t('Explore My Work')} <ArrowRight size={16} aria-hidden="true" /></a>
          {cv.url && <a className="button secondary-button" href={cv.url} download>{t('Download CV')} <Download size={16} aria-hidden="true" /></a>}
        </div>
        {links.length > 0 && <ul className="hero-links">{links.map(link => <li key={link.url}><ExternalLink url={link.url}>{link.label}</ExternalLink></li>)}</ul>}</motion.div>
      </motion.div>
      <motion.div className="portrait-stage" initial={paused ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
        <Torus paused={paused} />
        <div className="portrait-frame"><span className="portrait-light" aria-hidden="true" /><MediaImage priority src={profile.portrait} alt={profile.portraitAlt || profile.name}
          fallback={<div className="portrait-placeholder"><Monogram name={profile.name} /></div>} /></div>
        {interests.length > 0 && <div className="profile-readout"><span>{t('Profile / focus')}</span>
          <ul aria-label={t('Areas of interest')}>{interests.map(interest => <li key={interest}>{interest}</li>)}</ul></div>}
        {profile.location && <p className="location-chip"><MapPin size={14} aria-hidden="true" />{profile.location}</p>}
      </motion.div>
    </div>
  </section>
}
