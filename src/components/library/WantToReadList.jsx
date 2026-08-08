import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLibrary } from '../../hooks/useLibrary.js'
import { useReaderPrefs } from '../../hooks/useReaderPrefs.js'
import BookCover from '../shared/BookCover.jsx'
import EmptyState from '../shared/EmptyState.jsx'
import Modal from '../shared/Modal.jsx'
import styles from './WantToReadList.module.css'

const PREVIEW_COUNT = 3

function RankedList({ books, totalCount, reorderWantToRead, reorderable }) {
  const { warmth } = useReaderPrefs()

  return (
    <ol className={styles.list}>
      {books.map((book, index) => (
        <li key={book.id} className={styles.item} style={{ filter: `sepia(${warmth}%)` }}>
          <Link to={`/read/${book.id}`} className={styles.coverWrap}>
            <BookCover id={book.id} title={book.title} coverUrl={book.coverUrl} />
          </Link>
          <div className={styles.info}>
            <span className={styles.rank}>{index + 1}</span>
            <div>
              <div className={styles.title}>{book.title}</div>
              <div className={styles.author}>{book.author}</div>
            </div>
          </div>
          {reorderable && totalCount > 1 && (
            <div className={styles.reorder}>
              <button
                disabled={index === 0}
                onClick={() => reorderWantToRead(book.id, 'up')}
                aria-label={`Move ${book.title} up`}
              >
                ▲
              </button>
              <button
                disabled={index === totalCount - 1}
                onClick={() => reorderWantToRead(book.id, 'down')}
                aria-label={`Move ${book.title} down`}
              >
                ▼
              </button>
            </div>
          )}
        </li>
      ))}
    </ol>
  )
}

export default function WantToReadList({ books }) {
  const { collections, reorderWantToRead } = useLibrary()
  const [showAll, setShowAll] = useState(false)
  const wantToRead = collections.find((collection) => collection.isBuiltIn)

  const orderedBooks = (wantToRead?.bookIds ?? [])
    .map((id) => books.find((book) => book.id === id))
    .filter(Boolean)

  if (orderedBooks.length === 0) {
    return <EmptyState title="Nothing on your want-to-read list" message="Add books you want to read next." />
  }

  const preview = orderedBooks.slice(0, PREVIEW_COUNT)

  return (
    <>
      <RankedList books={preview} totalCount={orderedBooks.length} reorderable={false} />

      <button className={styles.seeAll} onClick={() => setShowAll(true)}>
        {orderedBooks.length > PREVIEW_COUNT ? `See All ${orderedBooks.length} & Reorder →` : 'Reorder →'}
      </button>

      {showAll && (
        <Modal title="Want to Read" onClose={() => setShowAll(false)}>
          <RankedList
            books={orderedBooks}
            totalCount={orderedBooks.length}
            reorderWantToRead={reorderWantToRead}
            reorderable
          />
        </Modal>
      )}
    </>
  )
}
