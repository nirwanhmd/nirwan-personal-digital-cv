import { AnimatePresence, MotionConfig } from 'motion/react'
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import DetailDialog from './components/DetailDialog.jsx'
import { Footer, Navigation, navigationLinks } from './components/Navigation.jsx'
import SectionNavigator from './components/SectionNavigator.jsx'
import { getPortfolio } from './data/portfolio.js'
import { useLanguage } from './i18n/language.js'
import { useActiveSection } from './hooks/useActiveSection.js'
import { About, Skills, Timeline } from './sections/Background.jsx'
import { Contact, CredentialDetail, Credentials } from './sections/Closing.jsx'
import Hero from './sections/Hero.jsx'
import { Hobbies, HobbyDetail } from './sections/Hobbies.jsx'
import { ProjectDetail, Projects } from './sections/Projects.jsx'

const details = { project: ProjectDetail, certificate: CredentialDetail, achievement: CredentialDetail, hobby: HobbyDetail }

const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
function observeMotion(listener) {
  motionQuery.addEventListener('change', listener)
  return () => motionQuery.removeEventListener('change', listener)
}

export default function App() {
  const { language, t } = useLanguage()
  const portfolio = useMemo(() => getPortfolio(language), [language])
  const showAchievements = portfolio.settings.showAchievements && portfolio.achievements.length > 0
  const showHobbies = portfolio.hobbies.length > 0
  const links = useMemo(() => navigationLinks(showAchievements, showHobbies, t), [showAchievements, showHobbies, t])
  useEffect(() => {
    document.title = portfolio.settings.siteTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', portfolio.settings.metaDescription)
  }, [portfolio.settings])
  const reduced = useSyncExternalStore(observeMotion, () => motionQuery.matches)
  const [userPaused, setUserPaused] = useState(() => {
    try { return localStorage.getItem('portfolio-pause') === 'true' } catch { return false }
  })
  const paused = userPaused || reduced
  useEffect(() => {
    document.documentElement.dataset.motion = paused ? 'paused' : 'running'
    try { localStorage.setItem('portfolio-pause', String(userPaused)) } catch { /* Optional storage. */ }
  }, [paused, userPaused])
  const [selection, setSelection] = useState(null)
  const progressRef = useRef(null)
  const active = useActiveSection(links, progressRef)
  const open = (type, entry) => setSelection({ type, id: entry.id })
  const detailEntries = {
    project: portfolio.projects,
    certificate: portfolio.certificates,
    achievement: portfolio.achievements,
    hobby: portfolio.hobbies,
  }
  const entry = selection && detailEntries[selection.type].find(item => item.id === selection.id)
  const Detail = selection && details[selection.type]
  return (
    <MotionConfig reducedMotion={paused ? "always" : "user"}>
      <Navigation links={links} name={portfolio.profile.name} cv={portfolio.cv} paused={paused} reduced={reduced} onPause={() => setUserPaused(value => !value)}
        active={active} progressRef={progressRef} />
      <main id="main" className="page-shell" tabIndex={-1}>
        <Hero paused={paused} profile={portfolio.profile} interests={portfolio.about.interests} contact={portfolio.contact} cv={portfolio.cv} />
        <About content={portfolio.about} />
        <Timeline entries={portfolio.education} />
        <Skills skills={portfolio.skills} />
        <Timeline entries={portfolio.experience} experience paused={paused} />
        <Projects projects={portfolio.projects} onOpen={entry => open('project', entry)} />
        <div className={'credentials-band' + (showAchievements && portfolio.certificates.length <= 2 && portfolio.achievements.length <= 2 ? ' paired' : '')}>
          <Credentials entries={portfolio.certificates} onOpen={entry => open('certificate', entry)} />
          {showAchievements && <Credentials entries={portfolio.achievements} onOpen={entry => open('achievement', entry)} achievements />}
        </div>
        <Hobbies entries={portfolio.hobbies} onOpen={entry => open('hobby', entry)} />
        <Contact contact={portfolio.contact} />
      </main>
      <Footer links={links} socialLinks={portfolio.contact.links} footerText={portfolio.settings.footerText} name={portfolio.profile.name} />
      <SectionNavigator links={links} active={active} />
      <AnimatePresence>
        {entry && <DetailDialog paused={paused} key={selection.type + ':' + selection.id} title={entry.title} onClose={() => setSelection(null)}>
          <Detail entry={entry} />
        </DetailDialog>}
      </AnimatePresence>
    </MotionConfig>
  )
}
