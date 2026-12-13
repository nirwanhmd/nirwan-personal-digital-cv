import { useEffect, useState } from 'react'

export function useActiveSection(links, progressRef) {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const root = document.documentElement
    const sections = links.map(([id]) => document.getElementById(id)).filter(Boolean)
    let frame
    const update = () => {
      const maximum = root.scrollHeight - window.innerHeight
      const fraction = maximum > 0 ? Math.max(0, Math.min(1, window.scrollY / maximum)) : 0
      progressRef.current?.style.setProperty('--progress', fraction)

      if (maximum > 0 && maximum - window.scrollY <= 2) {
        setActive(sections.at(-1)?.id ?? 'home')
        return
      }

      const activationLine = parseFloat(getComputedStyle(root).scrollPaddingTop) + 16
      const hash = window.location.hash.slice(1)
      let current = 'home'
      let nearestTop = -Infinity
      for (const section of sections) {
        const top = section.getBoundingClientRect().top
        if (top > activationLine) continue
        // Paired credentials share the same scroll position. The anchor resolves that tie.
        if (top > nearestTop + 1 || (Math.abs(top - nearestTop) <= 1 && section.id === hash)) {
          current = section.id
          nearestTop = top
        }
      }
      setActive(current)
    }
    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    const events = ['scroll', 'resize', 'hashchange']
    for (const event of events) window.addEventListener(event, schedule, { passive: true })
    const layout = new ResizeObserver(schedule)
    layout.observe(document.body)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      for (const event of events) window.removeEventListener(event, schedule)
      layout.disconnect()
    }
  }, [links, progressRef])

  return active
}
