import { Link } from 'react-router-dom'
import BookCover from '../shared/BookCover.jsx'
import styles from './CurrentlyReadingCard.module.css'

export default function CurrentlyReadingCard({ book }) {
  const progress = book.currentPage != null ? Math.round((book.currentPage / book.lengthPages) * 100) : 0

  return (
    <Link to={`/read/${book.id}`} className={styles.card}>
      <BookCover id={book.id} title={book.title} coverUrl={book.coverUrl} />
      <div className={styles.title}>{book.title}</div>
      <div className={styles.author}>{book.author}</div>
      <div className={styles.progressTrack}>
        <div className={styles.progressFill} style={{ width: `${progress}%` }} />
      </div>
      <div className={styles.progressLabel}>
        {progress}% · page {book.currentPage} of {book.lengthPages}
      </div>
    </Link>
  )
}
