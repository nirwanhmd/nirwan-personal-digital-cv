import { X } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useId, useRef } from 'react'
import { useLanguage } from '../i18n/language.js'

export default function DetailDialog({ title, children, onClose, paused }) {
  const { t } = useLanguage()
  const id = useId()
  const dialog = useRef(null)
  const closeButton = useRef(null)
  const systemReduced = useReducedMotion()
  const reduced = paused || systemReduced

  useEffect(() => {
    const element = dialog.current
    const trigger = document.activeElement
    const previousOverflow = document.body.style.overflow
    element.showModal()
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    return () => {
      element.close()
      document.body.style.overflow = previousOverflow
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true })
    }
  }, [])

  return (
    <motion.dialog ref={dialog} className="detail-dialog" aria-labelledby={id}
      initial={reduced ? false : { opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduced ? undefined : { opacity: 0, y: 12, scale: 0.97 }} transition={{ duration: reduced ? 0 : 0.28, ease: [0.2, 0.75, 0.2, 1] }}
      onCancel={event => { event.preventDefault(); onClose() }}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      <header className="dialog-header">
        <h2 id={id}>{title}</h2>
        <button ref={closeButton} className="icon-button" type="button" aria-label={t('Close dialog')} onClick={onClose}>
          <X size={22} aria-hidden="true" />
        </button>
      </header>
      <div className="dialog-body">{children}</div>
    </motion.dialog>
  )
}
