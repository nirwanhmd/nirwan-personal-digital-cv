import { Activity, ArrowLeft, ArrowRight, AudioLines, BrainCircuit, BriefcaseBusiness, ChevronDown, CircuitBoard, Code2, Compass, Cpu, GraduationCap, Layers3, Network, Radio, Target, Users, Waypoints } from 'lucide-react'
import { AnimatePresence } from 'motion/react'
import { useState } from 'react'
import DetailDialog from '../components/DetailDialog.jsx'
import { EngineeringArt } from '../components/SectionArt.jsx'
import { EmptyState, MediaImage, Paragraphs, Section, Tags } from '../components/Shared.jsx'
import { useLanguage } from '../i18n/language.js'
import { formatDate } from '../i18n/messages.js'

const skillIcons = { ai: BrainCircuit, code: Code2, embedded: Cpu, networking: Network, audio: AudioLines }

function topicIcon(label, fallback = Waypoints) {
  if (/network|jaringan|routing/i.test(label)) return Network
  if (/telecom|telekom|radio|signal/i.test(label)) return Radio
  if (/electro|elektr|iot|internet of things|hardware|perangkat keras|embedded|sistem tertanam/i.test(label)) return CircuitBoard
  if (/program|code|software/i.test(label)) return Code2
  if (/intelligence|kecerdasan|machine learning/i.test(label)) return BrainCircuit
  if (/automat|otoma|engineering/i.test(label)) return Cpu
  return fallback
}

export function About({ content }) {
  const { t } = useLanguage()
  const hasCopy = Boolean(content.background || content.characteristics.length)
  const hasFocus = content.interests.length > 0
  const hasGoals = Boolean(content.careerGoals)
  return <Section id="about" title={t('About')}>
    {hasCopy || hasFocus || hasGoals ? <div className="about-grid">
      {hasCopy && <article className="about-intro">
        <h3 className="sr-only">{t('Background')}</h3>
        <Paragraphs value={content.background} />
        <Tags items={content.characteristics} />
      </article>}
      {(hasFocus || hasGoals) && <div className="about-sidebar">
        {hasFocus && <article className="about-focus">
          <h3>{t('Areas of focus')}</h3>
          <ul className="tags focus-tags">{content.interests.map(label => {
            const Icon = topicIcon(label, Compass)
            return <li key={label}><Icon size={17} aria-hidden="true" /><span>{label}</span></li>
          })}</ul>
        </article>}
        {hasGoals && <article className="about-goals">
          <div className="goals-head">
            <span className="goals-badge" aria-hidden="true"><Target size={22} strokeWidth={1.6} /></span>
            <h3>{t('Career goals')}</h3>
          </div>
          <Paragraphs value={content.careerGoals} />
        </article>}
      </div>}
    </div> : <EmptyState icon={Compass} title={t('About details pending')}>{t('More about my background and interests will appear here.')}</EmptyState>}
  </Section>
}

function TimelineCard({ item, icon: Icon, experience, paused }) {
  const { language, t } = useLanguage()
  const dates = [
    formatDate(item.start, language), item.active ? t('Present') : formatDate(item.end, language),
  ].filter(Boolean).join(' – ')
  return (
    <li className={'timeline-item panel ' + (experience ? 'experience-card' : 'education-card')}>
      <span className="timeline-icon icon-tile"><Icon size={20} aria-hidden="true" /></span>
      <div className="timeline-copy">
        <header className="timeline-title">
          <div>
            <h3>{experience ? item.subtitle || item.title : item.title}</h3>
            {item.subtitle && <p>{experience ? item.title : item.subtitle}</p>}
          </div>
          {dates && <p className="date-label">{dates}</p>}
        </header>
        {item.category && <Tags items={[item.category]} />}
        <Paragraphs value={item.description} />
      </div>
      {experience && <ExperienceDetails item={item} />}
      {item.image && (
        <div className="education-media">
          <MediaImage src={item.image} alt={item.imageAlt || t('{title} logo', { title: item.title })} />
        </div>
      )}
      {item.images?.length > 0 && <ExperienceGallery item={item} paused={paused} />}
    </li>
  )
}

function ExperienceGallery({ item, paused }) {
  const { t } = useLanguage()
  const [selected, setSelected] = useState(null)
  const { images } = item
  const active = selected === null ? null : images[selected]
  const altFor = (image, index) => image.alt || t('{title} image {number}', { title: item.title, number: index + 1 })

  function step(direction) {
    setSelected(index => index === null ? null : (index + direction + images.length) % images.length)
  }

  return (
    <>
      <div className="experience-media" role="group" aria-label={t('{title} gallery', { title: item.title })}>
        {images.map((image, index) => (
          <button key={image.image + index} type="button" className="experience-thumbnail"
            aria-label={t('Preview {title}', { title: altFor(image, index) })} onClick={() => setSelected(index)}>
            <MediaImage src={image.image} alt="" />
          </button>
        ))}
      </div>
      <AnimatePresence>
        {active && (
          <DetailDialog paused={paused} title={item.subtitle || item.title} onClose={() => setSelected(null)}>
            <div className="experience-lightbox">
              <MediaImage key={active.image} src={active.image} alt={altFor(active, selected)} />
              {images.length > 1 && (
                <div className="experience-lightbox-controls">
                  <button type="button" className="icon-button" aria-label={t('Previous image')} onClick={() => step(-1)}>
                    <ArrowLeft size={18} aria-hidden="true" />
                  </button>
                  <p role="status">{t('{number} of {total}', { number: selected + 1, total: images.length })}</p>
                  <button type="button" className="icon-button" aria-label={t('Next image')} onClick={() => step(1)}>
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </DetailDialog>
        )}
      </AnimatePresence>
    </>
  )
}

function ExperienceDetails({ item }) {
  const { t } = useLanguage()
  const groups = [
    ['Responsibilities', item.responsibilities],
    ['Contributions', item.contributions],
  ].filter(([, lines]) => lines?.length)

  if (!groups.length) return null

  return (
    <div className="experience-details">
      {groups.map(([title, lines]) => (
        <div className="experience-group" key={title}>
          <h4>{t(title)}</h4>
          <ul>{lines.map(line => <li key={line}>{line}</li>)}</ul>
        </div>
      ))}
    </div>
  )
}

export function Timeline({ entries, experience = false, paused }) {
  const { t } = useLanguage()
  const title = experience ? 'Experience' : 'Education'
  const Icon = experience ? BriefcaseBusiness : GraduationCap
  return (
    <Section id={experience ? 'experience' : 'education'} title={t(title)}>
      {entries.length === 0 ? (
        <EmptyState icon={Icon} title={t(experience ? 'Experience details pending' : 'Education details pending')}>
          {t(experience ? 'Verified roles and contributions will be added here.' : 'Verified institutions, programs, and dates will be added here.')}
        </EmptyState>
      ) : (
        <ol className="timeline">
          {entries.map(item => (
            <TimelineCard key={item.id} item={item} icon={Icon} experience={experience} paused={paused} />
          ))}
        </ol>
      )}
    </Section>
  )
}

function SkillGroup({ group }) {
  const soft = /soft|interpersonal/i.test(group.key)
  const GroupIcon = soft ? Users : CircuitBoard
  return <article className={'skill-group' + (soft ? ' soft-skills' : '')}>
    <h3><GroupIcon size={18} aria-hidden="true" />{group.name}</h3>
    <ul className="skill-list">{group.items.map((skill, index) => {
      const Icon = Object.hasOwn(skillIcons, skill.iconKey) ? skillIcons[skill.iconKey] : topicIcon(skill.sourceTitle, soft ? Users : Activity)
      const label = <><Icon size={18} aria-hidden="true" /><strong>{skill.title}</strong></>
      return <li key={skill.id} data-instrument={Icon === Network ? 'network' : Icon === Radio ? 'radio' : 'board'}>{skill.description
        ? <details open={!soft && index === 0}><summary>{label}<ChevronDown className="skill-chevron" size={16} /></summary><p>{skill.description}</p></details>
        : <span className="skill-name">{label}</span>}</li>
    })}</ul>
  </article>
}

function TechnologyMarquee({ skills }) {
  const titles = [...new Set(skills.filter(skill => !/soft|interpersonal/i.test(skill.categoryKey)).map(skill => skill.title))]
  if (titles.length < 2) return null
  const labels = Array.from({ length: Math.max(1, Math.ceil(5 / titles.length)) }, () => titles).flat()
  // Both halves have the same width. The repeated labels are decorative copies of the toolkit above.
  return <div className="technology-marquee" aria-hidden="true"><div className="marquee-track">
    {[0,1].map(copy => <div className="marquee-run" key={copy}>{labels.map((title, position) => {
      const Icon = topicIcon(title, Activity)
      return <span key={position}><Icon size={17} />{title}</span>
    })}</div>)}
  </div></div>
}

export function Skills({ skills }) {
  const { t } = useLanguage()
  const groups = new Map()
  for (const skill of skills) {
    const key = skill.categoryKey
    if (!groups.has(key)) groups.set(key, { key, name: skill.category, items: [] })
    groups.get(key).items.push(skill)
  }
  return <Section id="skills" title={t('Skills')}>
    {groups.size ? <>
      <EngineeringArt />
      <div className="skill-grid">{[...groups.values()].map(group => <SkillGroup key={group.key} group={group} />)}</div>
      <TechnologyMarquee skills={skills} />
    </> : <EmptyState icon={Layers3} title={t('Skills list pending')}>{t('Technical skills will be listed after confirmation.')}</EmptyState>}
  </Section>
}
