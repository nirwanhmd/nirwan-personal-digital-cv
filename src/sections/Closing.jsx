import { ArrowUpRight, Award, Copy, Send, Trophy } from 'lucide-react'
import { useState } from 'react'
import { EmptyState, ExternalLink, MediaImage, Paragraphs, Section } from '../components/Shared.jsx'
import { useLanguage } from '../i18n/language.js'
import { formatDate } from '../i18n/messages.js'

function yearLabel(date) {
  return date ? date.slice(0, 4) : ''
}

function CredentialDetails({ entry }) {
  const { language, t } = useLanguage()
  return (
    <>
      {entry.issuer && <p className="credential-detail-issuer">{entry.issuer}</p>}
      {(entry.date || entry.expiration) && (
        <p className="date-label">
          {entry.date && <time dateTime={entry.date}>{formatDate(entry.date, language, true)}</time>}
          {entry.date && entry.expiration && ' · '}
          {entry.expiration && <>{t('Expires')} <time dateTime={entry.expiration}>{formatDate(entry.expiration, language, true)}</time></>}
        </p>
      )}
      {entry.category && <p className="credential-detail-category">{entry.category}</p>}
      <Paragraphs value={entry.description} />
      {entry.url && <ExternalLink url={entry.url}>{t('View credential')}</ExternalLink>}
    </>
  )
}

export function Credentials({ entries, onOpen, achievements = false }) {
  const { t } = useLanguage()
  const title = achievements ? 'Achievements' : 'Certificates'
  const Icon = achievements ? Trophy : Award
  return (
    <Section id={achievements ? 'achievements' : 'certificates'} title={t(title)}>
      {entries.length ? (
        <div className="credential-grid">
          {entries.map(entry => {
            const year = yearLabel(entry.date)
            const hasDetails = Boolean(entry.image || entry.issuer || entry.date || entry.description
              || entry.category || entry.expiration || entry.url)
            return (
              <article className="credential-card" key={entry.id}>
                <div className="credential-image">
                  <MediaImage src={entry.image} alt={entry.imageAlt || entry.title}
                    fallback={<Icon className="credential-fallback" size={30} strokeWidth={1.5} aria-hidden="true" />} />
                </div>
                <Icon className="credential-stamp" strokeWidth={.8} aria-hidden="true" />
                <div className="credential-copy">
                  <h3>{entry.title}</h3>
                  {(entry.issuer || year) && (
                    <div className="credential-meta">
                      {entry.issuer && <span className="credential-issuer" title={entry.issuer}>{entry.issuer}</span>}
                      {year && <span className="date-label credential-year">{year}</span>}
                    </div>
                  )}
                  {hasDetails && (
                    <footer className="credential-footer">
                      <button type="button" className="text-link credential-action" onClick={() => onOpen(entry)}
                        aria-label={t('Preview {title}', { title: entry.title })}>{t('Preview')} <ArrowUpRight size={15} aria-hidden="true" /></button>
                    </footer>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      ) : <EmptyState icon={Icon} title={t(achievements ? 'Achievements pending' : 'Certificates pending')}>
        {t(achievements ? 'Verified achievements will appear here when available.' : 'Verified certificates will appear here when available.')}
      </EmptyState>}
    </Section>
  )
}

export function CredentialDetail({ entry }) {
  return (
    <div className="project-detail">
      {entry.image && (
        <div className="credential-preview">
          <MediaImage src={entry.image} alt={entry.imageAlt || entry.title} />
        </div>
      )}
      <CredentialDetails entry={entry} />
    </div>
  )
}

export function Contact({ contact }) {
  const { t } = useLanguage()
  const [message, setMessage] = useState('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email)
      setMessage('Email address copied.')
    } catch {
      setMessage('Could not copy automatically. You can select the address to copy it.')
    }
  }
  return (
    <Section id="contact" title={t('Get in touch')} className="contact-section">
      <div className="contact-panel">
        <Paragraphs value={contact.description || (contact.email || contact.links.length
          ? t('Have a project or collaboration in mind? Get in touch.') : t('Professional contact details will be added here once confirmed.'))} />
        {(contact.email || contact.links.length > 0) && <div className="contact-actions">
          {contact.email && <>
            <a className="text-link contact-email" href={'mailto:' + contact.email.replaceAll('%', '%25')}>{contact.email}<ArrowUpRight size={22} aria-hidden="true" /></a>
            <a className="button primary-button" href={'mailto:' + contact.email.replaceAll('%', '%25')}>{t('Send a message')} <Send size={16} /></a>
            <button className="button secondary-button" type="button" onClick={copyEmail}><Copy size={17} aria-hidden="true" /> {t('Copy email')}</button>
          </>}
          {contact.links.length > 0 && <ul className="hero-links">{contact.links.map(link =>
            <li key={link.url}><ExternalLink url={link.url}>{link.label}</ExternalLink></li>)}</ul>}
          <p className="copy-feedback" role="status">{message && t(message)}</p>
        </div>}
      </div>
    </Section>
  )
}
