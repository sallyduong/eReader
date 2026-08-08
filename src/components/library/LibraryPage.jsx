import { useState } from 'react'
import { useLibrary } from '../../hooks/useLibrary.js'
import { useReaderPrefs } from '../../hooks/useReaderPrefs.js'
import { DEFAULT_FILTERS, filterBooks } from '../../utils/filterUtils.js'
import FilterBar from './FilterBar.jsx'
import CurrentlyReadingShelf from './CurrentlyReadingShelf.jsx'
import SeriesGroup from './SeriesGroup.jsx'
import WantToReadList from './WantToReadList.jsx'
import CollectionsSection from './CollectionsSection.jsx'
import FinishedShelf from './FinishedShelf.jsx'
import PostFinishPrompt from './PostFinishPrompt.jsx'
import DisplaySettings from '../reader/DisplaySettings.jsx'
import EmptyState from '../shared/EmptyState.jsx'
import styles from './LibraryPage.module.css'

const CURRENTLY_READING_VISIBLE = 3

export default function LibraryPage() {
  const { books, collections, markFinished } = useLibrary()
  const { brightness, warmth } = useReaderPrefs()
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [justFinishedBook, setJustFinishedBook] = useState(null)
  const [currentlyReadingStart, setCurrentlyReadingStart] = useState(0)
  const [showUniversalSettings, setShowUniversalSettings] = useState(false)

  const filteredBooks = filterBooks(books, filters, { collections })

  const currentlyReadingBooks = filteredBooks.filter((book) => book.status === 'currently_reading')
  const currentlyReadingMaxStart = Math.max(0, currentlyReadingBooks.length - CURRENTLY_READING_VISIBLE)
  const currentlyReadingClampedStart = Math.min(currentlyReadingStart, currentlyReadingMaxStart)
  const visibleCurrentlyReading = currentlyReadingBooks.slice(
    currentlyReadingClampedStart,
    currentlyReadingClampedStart + CURRENTLY_READING_VISIBLE,
  )

  function handleMarkFinished(book) {
    markFinished(book.id)
    setJustFinishedBook(book)
  }

  return (
    <div className={styles.page} style={{ filter: `brightness(${brightness}%)` }}>
      <div className={styles.backgroundLayer} style={{ filter: `sepia(${warmth}%)` }} />

      <div className={styles.content}>
        <div className={styles.headerRow}>
          <h1 className={styles.title}>Sally's Library</h1>
          <div className={styles.headerActions}>
            <button
              className={styles.settingsButton}
              onClick={() => setShowUniversalSettings(true)}
              aria-label="Universal Settings"
            >
              ⚙
            </button>
            <FilterBar filters={filters} onChange={setFilters} />
          </div>
        </div>
        <p className={styles.subtitle}>{books.length} books</p>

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
              <div className={styles.sectionHeaderRow}>
                <h2 className={styles.sectionTitleNoMargin}>Currently Reading</h2>
                {currentlyReadingBooks.length > CURRENTLY_READING_VISIBLE && (
                  <div className={styles.arrowGroup}>
                    <button
                      className={styles.arrow}
                      onClick={() => setCurrentlyReadingStart((i) => Math.max(0, i - 1))}
                      disabled={currentlyReadingClampedStart === 0}
                      aria-label="Show previous book"
                    >
                      ‹
                    </button>
                    <button
                      className={styles.arrow}
                      onClick={() => setCurrentlyReadingStart((i) => Math.min(currentlyReadingMaxStart, i + 1))}
                      disabled={currentlyReadingClampedStart >= currentlyReadingMaxStart}
                      aria-label="Show next book"
                    >
                      ›
                    </button>
                  </div>
                )}
              </div>
              <CurrentlyReadingShelf books={visibleCurrentlyReading} onMarkFinished={handleMarkFinished} />
            </section>

            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Want to Read</h2>
              <WantToReadList books={filteredBooks} />
            </section>

            <section className={styles.section}>
              <div className={styles.twoCol}>
                <div>
                  <h3 className={styles.colTitle}>Series</h3>
                  <SeriesGroup books={filteredBooks} />
                </div>
                <div>
                  <h3 className={styles.colTitle}>Collections</h3>
                  <CollectionsSection books={filteredBooks} />
                </div>
              </div>
            </section>

            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Finished</h2>
              <FinishedShelf books={filteredBooks} />
            </section>
          </>
        )}

        {justFinishedBook && (
          <PostFinishPrompt book={justFinishedBook} books={books} onDismiss={() => setJustFinishedBook(null)} />
        )}

        {showUniversalSettings && <DisplaySettings onClose={() => setShowUniversalSettings(false)} />}
      </div>
    </div>
  )
}
