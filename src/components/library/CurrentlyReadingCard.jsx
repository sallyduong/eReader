import { Link } from 'react-router-dom'
import BookCover from '../shared/BookCover.jsx'
import InfoButton from './InfoButton.jsx'
import styles from './CurrentlyReadingCard.module.css'

export default function CurrentlyReadingCard({ book, onMarkFinished }) {
  const progress = book.currentPage != null ? Math.round((book.currentPage / book.lengthPages) * 100) : 0

  return (
    <Link to={`/read/${book.id}`} className={styles.card}>
      <div className={styles.coverWrap}>
        <BookCover id={book.id} title={book.title} coverUrl={book.coverUrl} />
        <InfoButton book={book} onMarkFinished={onMarkFinished} />
      </div>
      <div className={styles.title}>{book.title}</div>
      <div className={styles.author}>{book.author}</div>
      <div className={styles.progressRow}>
        <span className={styles.progressPercent}>{progress}%</span>
        <div className={styles.progressTrack}>
          <div className={styles.progressFill} style={{ width: `${progress}%` }} />
        </div>
      </div>
    </Link>
  )
}
