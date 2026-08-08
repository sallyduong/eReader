import { useState } from 'react'
import { useLibrary } from '../../hooks/useLibrary.js'
import Modal from '../shared/Modal.jsx'
import { getChapters } from '../../data/chapters.js'
import styles from './BookmarksPanel.module.css'

export default function BookmarksPanel({ book, onClose, onJumpToPage }) {
  const { bookmarks, addBookmark, removeBookmark } = useLibrary()
  const [label, setLabel] = useState('')
  const chapters = getChapters(book)
  const bookBookmarks = bookmarks.filter((b) => b.bookId === book.id)

  function currentLocation() {
    const chapter =
      chapters.find((c, i) => {
        const next = chapters[i + 1]
        return (book.currentPage ?? 0) >= c.startPage && (!next || (book.currentPage ?? 0) < next.startPage)
      }) ?? chapters[0]
    return chapter.location
  }

  function locationToPage(location) {
    const chapter = chapters.find((c) => c.location === location)
    return chapter ? chapter.startPage : 1
  }

  function handleAdd() {
    addBookmark(book.id, currentLocation(), label.trim() || null)
    setLabel('')
  }

  return (
    <Modal title="Bookmarks" onClose={onClose}>
      <div className={styles.addRow}>
        <input
          className={styles.labelInput}
          placeholder="Optional label"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        />
        <button className={styles.addButton} onClick={handleAdd}>
          + Add Here
        </button>
      </div>

      {bookBookmarks.length === 0 ? (
        <p className={styles.empty}>No bookmarks yet.</p>
      ) : (
        <ul className={styles.list}>
          {bookBookmarks.map((bookmark, i) => (
            <li key={`${bookmark.location}-${i}`} className={styles.item}>
              <button
                className={styles.jumpButton}
                onClick={() => onJumpToPage(locationToPage(bookmark.location))}
              >
                {bookmark.label || bookmark.location}
              </button>
              <button
                className={styles.removeButton}
                onClick={() => removeBookmark(book.id, bookmark.location)}
                aria-label="Remove bookmark"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </Modal>
  )
}
