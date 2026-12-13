import { ArrowUpRight, BookOpen, Camera, Compass, Headphones, Mountain, Palette, Pencil, Route } from 'lucide-react'
import { MediaGallery, MediaImage, Paragraphs, Section } from '../components/Shared.jsx'
import { useLanguage } from '../i18n/language.js'

const hobbyIcons = new Map([
  ['book', BookOpen], ['camera', Camera], ['music', Headphones], ['outdoors', Mountain],
  ['art', Palette], ['writing', Pencil], ['travel', Route],
])

export function Hobbies({ entries, onOpen }) {
  const { t } = useLanguage()
  if (entries.length === 0) return null

  return (
    <Section id="hobbies" title={t('Beyond Engineering')} intro={t('The interests and activities that keep me creative, balanced, and inspired beyond academics.')}>
      <div className="hobby-grid">
        {entries.map(entry => {
          const Icon = hobbyIcons.get(entry.iconKey) ?? Compass
          return (
            <article className="hobby-card" key={entry.id}>
              {entry.cover && (
                <div className="hobby-image">
                  <MediaImage src={entry.cover} alt={entry.coverAlt || entry.title}
                    fallback={<Icon size={40} aria-hidden="true" />} />
                </div>
              )}
              <div className="hobby-copy">
                <div className="hobby-meta">
                  <Icon size={21} aria-hidden="true" />
                  {entry.category && <span>{entry.category}</span>}
                </div>
                <h3>{entry.title}</h3>
                <Paragraphs value={entry.summary || entry.description} />
                {(entry.gallery.length > 0 || (entry.summary && entry.description)) && (
                  <button className="text-link" type="button" onClick={() => onOpen(entry)}
                    aria-label={t('Explore {title}', { title: entry.title })}>{t('Explore interest')} <ArrowUpRight size={16} aria-hidden="true" /></button>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </Section>
  )
}

export function HobbyDetail({ entry }) {
  return (
    <div className="project-detail">
      <Paragraphs value={entry.description || entry.summary} />
      <MediaGallery items={entry.gallery} title={entry.title} />
    </div>
  )
}
