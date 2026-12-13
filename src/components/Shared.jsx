import { ArrowUpRight, ImageOff } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Terrain } from './SectionArt.jsx'
import { useState } from 'react'
import { useLanguage } from '../i18n/language.js'

export function Section({ id, title, intro, children, className = '' }) {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const labels = { about: 'Get to know me', education: 'Academic journey', skills: 'Technical toolkit', experience: 'Real-world practice',
    projects: 'Project showcase', certificates: 'Certifications', achievements: 'Recognition', hobbies: 'Interests', contact: 'Let’s collaborate' }
  return (
    <section className={'section ' + className} id={id} aria-labelledby={id + '-title'} tabIndex={-1}>
      {(id === 'about' || id === 'contact') && <Terrain />}
      <motion.div className="section-heading" initial={false}
        whileInView={reduce ? undefined : { x: [-12, 0], opacity: [0.8, 1] }}
        viewport={{ once: true, amount: 0.45 }} transition={{ duration: 0.42 }}>
        <span className="section-kicker">{t(labels[id])}</span>
        <h2 id={id + '-title'}>{title}</h2>
        {intro && <p>{intro}</p>}
      </motion.div>
      {children}
    </section>
  )
}

export function EmptyState({ icon: Icon, title, children }) {
  return (
    <div className="empty-state">
      <span className="icon-tile"><Icon size={20} aria-hidden="true" /></span>
      <div><h3>{title}</h3><p>{children}</p></div>
    </div>
  )
}

export function ExternalLink({ url, children }) {
  return <a className="text-link" href={url}>{children}<ArrowUpRight size={15} aria-hidden="true" /></a>
}

export function MediaImage({ src, alt, priority = false, className = '', fallback }) {
  const { t } = useLanguage()
  const [failedSrc, setFailedSrc] = useState('')
  if (!src || failedSrc === src) {
    return fallback ?? <div className="image-unavailable"><ImageOff size={18} aria-hidden="true" /> {t('Image unavailable')}</div>
  }
  return <img className={className} src={src} alt={alt} loading={priority ? 'eager' : 'lazy'}
    fetchPriority={priority ? 'high' : undefined} decoding="async" onError={() => setFailedSrc(src)} />
}

export function MediaGallery({ items, title }) {
  const { t } = useLanguage()
  return items.length > 0 && (
    <div className="media-gallery">
      {items.map((item, index) => (
        <MediaImage key={item.image + index} src={item.image} alt={item.alt || t('{title} image {number}', { title, number: index + 1 })} />
      ))}
    </div>
  )
}

export function Tags({ items }) {
  return items.length > 0 && (
    <ul className="tags">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  )
}

export function Paragraphs({ value }) {
  return value && value.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)
}
