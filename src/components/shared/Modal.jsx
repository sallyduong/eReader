import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import styles from './Modal.module.css'

export default function Modal({ title, onClose, children, size, backdrop = true }) {
  const modalRoot = document.getElementById('modal-root')

  useEffect(() => {
    const screenEl = document.getElementById('device-screen')
    if (!screenEl) return
    const previousOverflow = screenEl.style.overflowY
    screenEl.style.overflowY = 'hidden'
    return () => {
      screenEl.style.overflowY = previousOverflow
    }
  }, [])

  if (!modalRoot) return null

  const panelClass = size === 'large' ? `${styles.panel} ${styles.panelLarge}` : styles.panel
  const overlayClass = backdrop ? styles.overlay : `${styles.overlay} ${styles.overlayClear}`

  return createPortal(
    <div className={overlayClass} onClick={onClose}>
      <div className={panelClass} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          <button className={styles.close} onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>,
    modalRoot,
  )
}
