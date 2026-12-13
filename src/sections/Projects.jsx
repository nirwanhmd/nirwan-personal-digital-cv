import { ArrowLeft, ArrowRight, ArrowUpRight, CircuitBoard, Cpu, Droplets, FlaskConical, Layers3, Sprout } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { EmptyState, ExternalLink, MediaGallery, MediaImage, Paragraphs, Section, Tags } from '../components/Shared.jsx'
import { useLanguage } from '../i18n/language.js'
import { formatDate } from '../i18n/messages.js'

function ConceptArt({ kind }) {
  const irrigation = kind === 'aigenta'
  return (
    <div className="project-art">
      <div className="art-diagram" aria-hidden="true">
        <span className="diagram-node node-left">{irrigation ? <Droplets size={24} /> : <Layers3 size={22} />}</span>
        <span className="diagram-node node-center">{irrigation ? <Sprout size={44} /> : <FlaskConical size={32} />}</span>
        <span className="diagram-node node-right">{irrigation ? <Cpu size={24} /> : <CircuitBoard size={22} />}</span>
      </div>
    </div>
  )
}

function ProjectVisual({ project }) {
  const { t } = useLanguage()
  return (
    <div className="project-visual">
      <MediaImage src={project.cover} alt={project.coverAlt || t('{title} cover', { title: project.title })}
        fallback={<ConceptArt kind={project.id} />} />
    </div>
  )
}

function Showcase({ entries, onOpen }) {
  const { language, t } = useLanguage()
  const [selected, setSelected] = useState(null)
  const start = useRef(null)
  const picker = useRef(null)
  const index = Math.max(0, entries.findIndex(entry => entry.id === selected))
  const project = entries[index]
  const multiple = entries.length > 1
  useEffect(() => {
    const strip = picker.current
    const button = strip?.querySelector('[aria-pressed="true"]')
    if (!strip || !button) return
    const stripRect = strip.getBoundingClientRect()
    const buttonRect = button.getBoundingClientRect()
    const pad = 3
    if (buttonRect.left < stripRect.left + pad) {
      strip.scrollLeft = Math.max(0, Math.floor(strip.scrollLeft + buttonRect.left - stripRect.left - pad))
    } else if (buttonRect.right > stripRect.right - pad) {
      strip.scrollLeft = Math.ceil(strip.scrollLeft + buttonRect.right - stripRect.right + pad)
    }
  }, [project.id, language])
  function step(direction) {
    setSelected(entries[(index + direction + entries.length) % entries.length].id)
  }
  function keyDown(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      const direction = event.key === 'ArrowLeft' ? -1 : 1
      const focusedButton = picker.current?.contains(event.target) ? event.target.closest('button') : null
      const focusedIndex = focusedButton ? [...picker.current.children].indexOf(focusedButton) : -1
      const baseIndex = focusedIndex >= 0 ? focusedIndex : index
      const nextIndex = (baseIndex + direction + entries.length) % entries.length
      setSelected(entries[nextIndex].id)
      if (focusedIndex >= 0) {
        picker.current.children[nextIndex]?.focus({ preventScroll: true })
      }
    }
  }
  function beginDrag(event) {
    if (!multiple || event.button !== 0 || !event.isPrimary || event.target.closest('button,a')) return
    start.current = { x: event.clientX, y: event.clientY, id: event.pointerId }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  function endDrag(event) {
    const drag = start.current
    start.current = null
    if (!drag || event.pointerId !== drag.id) return
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y
    if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy)*1.3) step(dx < 0 ? 1 : -1)
  }
  return <div className="project-showcase" role="region" aria-roledescription={t('carousel')} aria-label={t('Project showcase')}
    onKeyDown={multiple ? keyDown : undefined}>
    <div className="slide-stage" tabIndex={multiple ? 0 : undefined} aria-label={multiple ? t('Use left and right arrows to browse projects') : undefined}
      onPointerDown={beginDrag} onPointerUp={endDrag} onLostPointerCapture={() => { start.current = null }}
      onDragStart={event => event.preventDefault()}>
      <article key={project.id} className="project-slide" aria-roledescription={t('slide')} aria-label={t('{number} of {total}', { number: index + 1, total: entries.length })}>
        <div className="cover-mount"><div className="cover-frame"><ProjectVisual project={project} /></div></div>
        <div className="slide-copy">
          <div className="project-labels">
            {project.featured && <span className="feature-label">{t('Featured project')}</span>}
            {project.status && <span className="project-status"><span />{project.status}</span>}
          </div>
          <h3>{project.title}</h3>
          <Paragraphs value={project.summary} />
          <Tags items={project.categories} />
          {project.stack.length > 0 && <p className="project-stack">{project.stack.join(' · ')}</p>}
          <button className="button case-button" type="button" onClick={() => onOpen(project)}
            aria-label={t('View details for {title}', { title: project.title })}>{t('View project')} <ArrowUpRight size={16} /></button>
        </div>
      </article>
    </div>
    {multiple && <div className="project-browser">
      <div className="slide-controls">
        <button className="icon-button" type="button" aria-label={t('Previous project')} onClick={() => step(-1)}><ArrowLeft size={18} /></button>
        <span aria-hidden="true">{index + 1} / {entries.length}</span>
        <button className="icon-button" type="button" aria-label={t('Next project')} onClick={() => step(1)}><ArrowRight size={18} /></button>
      </div>
      <div ref={picker} className="project-picker" role="group" aria-label={t('Choose a project')}>
        {entries.map(entry => <button type="button" key={entry.id} title={entry.title} aria-pressed={project.id === entry.id}
          onClick={() => setSelected(entry.id)}>
          <span className="picker-image" aria-hidden="true"><MediaImage src={entry.cover} alt="" fallback={<CircuitBoard size={21} />} /></span>
          <span>{entry.title}</span></button>)}
      </div>
    </div>}
    <p className="sr-only" role="status">{t('Project {number} of {total}. {title}', { number: index + 1, total: entries.length, title: project.title })}</p>
  </div>
}

export function Projects({ projects, onOpen }) {
  const { t } = useLanguage()
  const [filter, setFilter] = useState(null)
  const categories = new Map()
  for (const project of projects) for (const category of project.categoryOptions) {
    if (!categories.has(category.key) || (category.localized && !categories.get(category.key).localized)) {
      categories.set(category.key, category)
    }
  }
  const active = categories.has(filter) ? filter : null
  const matching = active ? projects.filter(project => project.categoryOptions.some(category => category.key === active)) : projects
  const lead = matching.find(project => project.featured)
  const ordered = lead ? [lead, ...matching.filter(project => project !== lead)] : matching
  return <Section id="projects" title={t('Selected work')}>
    <div className="project-collection">
      {categories.size > 0 && <div className="filter-bar" role="group" aria-label={t('Filter projects')}>
        <button type="button" aria-pressed={!active} onClick={() => setFilter(null)}>{t('All projects')}</button>
        {[...categories].map(([key, category]) => <button key={key} type="button" aria-pressed={active === key}
          onClick={() => setFilter(key)}>{category.label}</button>)}
      </div>}
      {ordered.length ? <Showcase key={active ?? ''} entries={ordered} onOpen={onOpen} />
        : <EmptyState icon={CircuitBoard} title={t('Projects pending')}>{t('Verified project details will appear here.')}</EmptyState>}
    </div>
  </Section>
}

export function ProjectDetail({ entry: project }) {
  const { language, t } = useLanguage()
  return (
    <div className="project-detail">
      <ProjectVisual project={project} />
      {project.status && <p className="project-status"><span />{project.status}</p>}
      <Tags items={project.categories} />
      {project.date && <p className="date-label">{formatDate(project.date, language, true)}</p>}
      <Paragraphs value={project.description || project.summary} />
      {[
        ['Background', project.background], ['Contribution', project.contribution], ['Results', project.results],
      ].map(([title, value]) => value && <div key={title}><h3>{t(title)}</h3><Paragraphs value={value} /></div>)}
      {project.objectives.length > 0 && <div><h3>{t('Objectives')}</h3><ul>{project.objectives.map(item => <li key={item}>{item}</li>)}</ul></div>}
      {project.stack.length > 0 && <div><h3>{t('Technology')}</h3><Tags items={project.stack} /></div>}
      <MediaGallery items={project.gallery} title={project.title} />
      {project.links.length > 0 && <ul className="hero-links">{project.links.map(link =>
        <li key={link.label}><ExternalLink url={link.url}>{link.label}</ExternalLink></li>)}</ul>}
    </div>
  )
}
