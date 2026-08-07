import BookCard from './BookCard.jsx'
import EmptyState from '../shared/EmptyState.jsx'
import styles from './FinishedShelf.module.css'

export default function FinishedShelf({ books }) {
  const finished = books.filter((book) => book.status === 'finished')

  if (finished.length === 0) {
    return <EmptyState title="No finished books yet" message="Books you finish will show up here." />
  }

  return (
    <div className={styles.grid}>
      {finished.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  )
}
