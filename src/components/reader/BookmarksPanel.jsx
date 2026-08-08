import { useLibrary } from '../../hooks/useLibrary.js'
import Modal from '../shared/Modal.jsx'
import { getChapters } from '../../data/chapters.js'
import styles from './BookmarksPanel.module.css'

export default function BookmarksPanel({ book, onClose, onJumpToPage }) {
  const { bookmarks, highlights, addBookmark, removeBookmark, removeHighlight } = useLibrary()
  const chapters = getChapters(book)
  const bookBookmarks = bookmarks.filter((b) => b.bookId === book.id)
  const bookHighlights = highlights.filter((h) => h.bookId === book.id)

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

  return (
    <Modal title="Bookmarks" onClose={onClose}>
      <button className={styles.addButton} onClick={() => addBookmark(book.id, currentLocation())}>
        + Bookmark This Page
      </button>

      <div className={styles.sectionTitle}>Bookmarked Pages</div>
      {bookBookmarks.length === 0 ? (
        <p className={styles.empty}>No bookmarked pages yet.</p>
      ) : (
        <ul className={styles.list}>
          {bookBookmarks.map((bookmark, i) => (
            <li key={`${bookmark.location}-${i}`} className={styles.item}>
              <button className={styles.jumpButton} onClick={() => onJumpToPage(locationToPage(bookmark.location))}>
                Page {locationToPage(bookmark.location)}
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

      <div className={styles.sectionTitle}>Highlighted Text</div>
      {bookHighlights.length === 0 ? (
        <p className={styles.empty}>No highlights yet.</p>
      ) : (
        <ul className={styles.list}>
          {bookHighlights.map((highlight, i) => (
            <li key={`${highlight.location}-${i}`} className={styles.highlightRow}>
              <button
                className={styles.highlightButton}
                onClick={() => onJumpToPage(locationToPage(highlight.location))}
              >
                <span className={styles.highlightText}>“{highlight.text}”</span>
                <span className={styles.highlightPage}>Page {locationToPage(highlight.location)}</span>
              </button>
              <button
                className={styles.removeButton}
                onClick={() => removeHighlight(book.id, highlight.location, highlight.text)}
                aria-label="Remove highlight"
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
