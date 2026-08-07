import CurrentlyReadingCard from './CurrentlyReadingCard.jsx'
import EmptyState from '../shared/EmptyState.jsx'
import styles from './CurrentlyReadingShelf.module.css'

export default function CurrentlyReadingShelf({ books }) {
  const currentlyReading = books.filter((book) => book.status === 'currently_reading')

  if (currentlyReading.length === 0) {
    return (
      <EmptyState
        title="Nothing in progress"
        message="Start something from your Want to Read list when you're ready."
      />
    )
  }

  return (
    <div className={styles.shelf}>
      {currentlyReading.map((book) => (
        <CurrentlyReadingCard key={book.id} book={book} />
      ))}
    </div>
  )
}
