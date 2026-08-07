import { useLibrary } from '../../hooks/useLibrary.js'
import BookCard from './BookCard.jsx'
import styles from './LibraryPage.module.css'

export default function LibraryPage() {
  const { books } = useLibrary()

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Your library</h1>
      <p className={styles.subtitle}>{books.length} books</p>
      <div className={styles.grid}>
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  )
}
