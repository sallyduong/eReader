import { Link } from 'react-router-dom'
import styles from './ReaderHeader.module.css'

export default function ReaderHeader({ chapterTitle, minutesLeft, onOpenSettings, onOpenToolbar }) {
  return (
    <div className={styles.header}>
      <Link to="/" className={styles.back} aria-label="Back to library">
        ←
      </Link>
      <div className={styles.chapterInfo}>
        <div className={styles.chapterTitle}>{chapterTitle}</div>
        <div className={styles.minutesLeft}>{minutesLeft} min left in chapter</div>
      </div>
      <div className={styles.iconButtons}>
        <button className={styles.iconButton} onClick={onOpenSettings} aria-label="Universal Settings">
          ⚙
        </button>
        <button className={styles.iconButton} onClick={onOpenToolbar} aria-label="Reading Screen Toolbar">
          ☰
        </button>
      </div>
    </div>
  )
}
