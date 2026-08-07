import { Link } from 'react-router-dom'
import BookCover from '../shared/BookCover.jsx'
import styles from './BookCard.module.css'

export default function BookCard({ book }) {
  return (
    <Link className={styles.card} to={`/read/${book.id}`}>
      <BookCover id={book.id} title={book.title} coverUrl={book.coverUrl} />
      <div className={styles.title}>{book.title}</div>
      <div className={styles.author}>{book.author}</div>
    </Link>
  )
}
