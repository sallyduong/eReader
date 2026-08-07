import { useState } from 'react'
import { useLibrary } from '../../hooks/useLibrary.js'
import { DEFAULT_FILTERS, filterBooks } from '../../utils/filterUtils.js'
import FilterBar from './FilterBar.jsx'
import CurrentlyReadingShelf from './CurrentlyReadingShelf.jsx'
import WantToReadList from './WantToReadList.jsx'
import FinishedShelf from './FinishedShelf.jsx'
import EmptyState from '../shared/EmptyState.jsx'
import styles from './LibraryPage.module.css'

export default function LibraryPage() {
  const { books, collections } = useLibrary()
  const [filters, setFilters] = useState(DEFAULT_FILTERS)

  const filteredBooks = filterBooks(books, filters, { collections })

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Your library</h1>
      <p className={styles.subtitle}>{books.length} books</p>

      <FilterBar filters={filters} onChange={setFilters} />

      {filteredBooks.length === 0 ? (
        <EmptyState
          title="No books match these filters"
          message="Try loosening or clearing a filter."
          actionLabel="Clear all filters"
          onAction={() => setFilters(DEFAULT_FILTERS)}
        />
      ) : (
        <>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Currently Reading</h2>
            <CurrentlyReadingShelf books={filteredBooks} />
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Want to Read</h2>
            <WantToReadList books={filteredBooks} />
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Finished</h2>
            <FinishedShelf books={filteredBooks} />
          </section>
        </>
      )}
    </div>
  )
}
