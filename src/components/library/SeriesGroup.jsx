import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLibrary } from '../../hooks/useLibrary.js'
import Modal from '../shared/Modal.jsx'
import BookCover from '../shared/BookCover.jsx'
import styles from './SeriesGroup.module.css'

const STATUS_LABEL = {
  finished: 'Finished',
  currently_reading: 'Reading',
  want_to_read: 'Want to read',
}

function SeriesBookList({ books, onNavigate }) {
  return (
    <ol className={styles.list}>
      {books
        .slice()
        .sort((a, b) => (a.seriesPosition ?? 0) - (b.seriesPosition ?? 0))
        .map((book) => (
          <li key={book.id} className={styles.item}>
            <Link to={`/read/${book.id}`} className={styles.itemCover} onClick={onNavigate}>
              <BookCover id={book.id} title={book.title} coverUrl={book.coverUrl} />
            </Link>
            <div>
              <div className={styles.itemTitle}>
                #{book.seriesPosition} {book.title}
              </div>
              <div className={styles.status}>{STATUS_LABEL[book.status]}</div>
            </div>
          </li>
        ))}
    </ol>
  )
}

export default function SeriesGroup({ books }) {
  const { series } = useLibrary()
  const [openSeriesId, setOpenSeriesId] = useState(null)
  const [showAllSeries, setShowAllSeries] = useState(false)

  // A series only reads as "one entity" once 2+ of its books are owned —
  // otherwise it's just a normal single book (§13 edge case).
  const seriesWithBooks = series
    .map((s) => ({
      ...s,
      books: s.bookIds.map((id) => books.find((b) => b.id === id)).filter(Boolean),
    }))
    .filter((s) => s.books.length >= 2)

  if (seriesWithBooks.length === 0) return null

  const openSeries = seriesWithBooks.find((s) => s.id === openSeriesId)

  return (
    <div>
      <div className={styles.row}>
        {seriesWithBooks.map((s) => {
          const finishedCount = s.books.filter((b) => b.status === 'finished').length
          return (
            <button key={s.id} className={styles.card} onClick={() => setOpenSeriesId(s.id)}>
              <div className={styles.stack}>
                {s.books.slice(0, 3).map((book, i) => (
                  <div key={book.id} className={styles.stackCover} style={{ left: `${i * 16}px`, zIndex: 3 - i }}>
                    <BookCover id={book.id} title={book.title} coverUrl={book.coverUrl} />
                  </div>
                ))}
              </div>
              <div className={styles.title}>{s.title}</div>
              <div className={styles.meta}>
                {finishedCount}/{s.books.length} finished
              </div>
            </button>
          )
        })}
      </div>

      <button className={styles.moreButton} onClick={() => setShowAllSeries(true)}>
        More Series →
      </button>

      {openSeries && (
        <Modal title={openSeries.title} onClose={() => setOpenSeriesId(null)}>
          <SeriesBookList books={openSeries.books} onNavigate={() => setOpenSeriesId(null)} />
        </Modal>
      )}

      {showAllSeries && (
        <Modal title="All Series" onClose={() => setShowAllSeries(false)}>
          {seriesWithBooks.map((s) => (
            <div key={s.id} className={styles.allSeriesGroup}>
              <h3 className={styles.allSeriesTitle}>{s.title}</h3>
              <SeriesBookList books={s.books} onNavigate={() => setShowAllSeries(false)} />
            </div>
          ))}
        </Modal>
      )}
    </div>
  )
}
