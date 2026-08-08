import { Link } from 'react-router-dom'
import BookCover from '../shared/BookCover.jsx'
import InfoButton from './InfoButton.jsx'
import styles from './BookCard.module.css'

export default function BookCard({ book }) {
  return (
    <Link className={styles.card} to={`/read/${book.id}`}>
      <div className={styles.coverWrap}>
        <BookCover id={book.id} title={book.title} coverUrl={book.coverUrl} />
        <InfoButton book={book} />
      </div>
      <div className={styles.title}>{book.title}</div>
      <div className={styles.author}>{book.author}</div>
    </Link>
  )
}
