import { ChevronDown, Waypoints } from 'lucide-react'
import { useRef, useState } from 'react'
import { useLanguage } from '../i18n/language.js'

export default function SectionNavigator({ links, active }) {
  const { t } = useLanguage()
  const [expanded, setExpanded] = useState(false)
  const toggle = useRef(null)
  if (!links.length) return null

  const activeIndex = Math.max(0, links.findIndex(([id]) => id === active))
  const activeLabel = links[activeIndex][1]
  const count = links.length
  const span = Math.max(1, count - 1)
  const trace = links.map((_, index) => {
    const x = (index / span) * 100
    const y = index % 2 === 0 ? 17 : 23
    return index === 0 ? `M${x} ${y}` : `H${x - 50 / span} L${x} ${y}`
  })

  function followSection(event, id) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    document.getElementById(id)?.focus({ preventScroll: true })
    setExpanded(false)
  }

  function handleKeys(event) {
    if (expanded && event.key === 'Escape' && toggle.current?.offsetWidth) {
      toggle.current.focus()
      setExpanded(false)
    }
  }

  return (
    <nav className="journey-nav" aria-label={t('Section journey map')}
      onKeyDown={handleKeys} onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false)
      }}>
      <div className="journey-shell" style={{ '--node-count': count }}>
        <span className="journey-readout">{activeLabel}</span>
        <button type="button" className="journey-toggle" ref={toggle}
          aria-expanded={expanded} aria-controls="journey-links" onClick={() => setExpanded(value => !value)}>
          <Waypoints size={17} aria-hidden="true" />
          <span>{t('Section map')}</span>
          <span className="journey-toggle-current">{activeLabel}</span>
          <ChevronDown size={15} aria-hidden="true" />
        </button>
        <div className="journey-track" id="journey-links">
          <svg className="journey-traces" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
            <path className="journey-contour" d="M0 27 Q18 10 36 22 T70 15 T100 24" />
            <path className="journey-bus" d={trace.join(' ')} />
            <path className="journey-bus-active" d={trace.slice(0, activeIndex + 1).join(' ')} />
          </svg>
          <ul className="journey-nodes">
            {links.map(([id, label]) => (
              <li key={id}>
                <a href={'#' + id} className="journey-node"
                  aria-current={id === active ? 'location' : undefined}
                  onClick={event => followSection(event, id)}>
                  <span className="node-via" aria-hidden="true"><span className="node-core" /></span>
                  <span className="journey-label">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}
