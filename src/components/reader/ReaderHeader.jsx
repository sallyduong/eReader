import { Link } from 'react-router-dom'
import styles from './ReaderHeader.module.css'

export default function ReaderHeader({ chapterTitle, minutesLeft, onToggleMenu }) {
  return (
    <div className={styles.header}>
      <Link to="/" className={styles.back} aria-label="Back to library">
        ←
      </Link>
      <div className={styles.chapterInfo}>
        <div className={styles.chapterTitle}>{chapterTitle}</div>
        <div className={styles.minutesLeft}>{minutesLeft} min left in chapter</div>
      </div>
      <button className={styles.menuButton} onClick={onToggleMenu} aria-label="Chapter navigation">
        ☰
      </button>
    </div>
  )
}
