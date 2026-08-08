import CurrentlyReadingCard from './CurrentlyReadingCard.jsx'
import EmptyState from '../shared/EmptyState.jsx'
import styles from './CurrentlyReadingShelf.module.css'

export default function CurrentlyReadingShelf({ books, onMarkFinished }) {
  if (books.length === 0) {
    return (
      <EmptyState
        title="Nothing in progress"
        message="Start something from your Want to Read list when you're ready."
      />
    )
  }

  return (
    <div className={styles.shelf}>
      {books.map((book) => (
        <CurrentlyReadingCard key={book.id} book={book} onMarkFinished={onMarkFinished} />
      ))}
    </div>
  )
}
