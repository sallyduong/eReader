import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLibrary } from '../../hooks/useLibrary.js'
import { useReaderPrefs } from '../../hooks/useReaderPrefs.js'
import Modal from '../shared/Modal.jsx'
import BookCover from '../shared/BookCover.jsx'
import NewCollectionModal from './NewCollectionModal.jsx'
import styles from './CollectionsSection.module.css'

export default function CollectionsSection({ books }) {
  const { collections } = useLibrary()
  const { warmth } = useReaderPrefs()
  const [openCollectionId, setOpenCollectionId] = useState(null)
  const [creating, setCreating] = useState(false)

  const customCollections = collections.filter((c) => !c.isBuiltIn)
  const openCollection = customCollections.find((c) => c.id === openCollectionId)
  const warmthFilter = { filter: `sepia(${warmth}%)` }

  return (
    <div>
      <div className={styles.row}>
        {customCollections.map((collection) => (
          <button
            key={collection.id}
            className={styles.chip}
            style={warmthFilter}
            onClick={() => setOpenCollectionId(collection.id)}
          >
            {collection.name} <span className={styles.count}>{collection.bookIds.length}</span>
          </button>
        ))}
        <button className={styles.newChip} style={warmthFilter} onClick={() => setCreating(true)}>
          + New Collection
        </button>
      </div>

      {openCollection && (
        <Modal title={openCollection.name} onClose={() => setOpenCollectionId(null)}>
          <ul className={styles.list}>
            {openCollection.bookIds
              .map((id) => books.find((b) => b.id === id))
              .filter(Boolean)
              .map((book) => (
                <li key={book.id} className={styles.item}>
                  <Link
                    to={`/read/${book.id}`}
                    className={styles.itemCover}
                    onClick={() => setOpenCollectionId(null)}
                  >
                    <BookCover id={book.id} title={book.title} coverUrl={book.coverUrl} />
                  </Link>
                  <div>
                    <div className={styles.itemTitle}>{book.title}</div>
                    <div className={styles.itemAuthor}>{book.author}</div>
                  </div>
                </li>
              ))}
          </ul>
        </Modal>
      )}

      {creating && <NewCollectionModal books={books} onClose={() => setCreating(false)} />}
    </div>
  )
}
