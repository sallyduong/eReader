import { useState } from 'react'
import Modal from '../shared/Modal.jsx'
import { getChapters } from '../../data/chapters.js'
import styles from './TableOfContents.module.css'

export default function TableOfContents({ book, onClose, onJumpToPage }) {
  const chapters = getChapters(book)
  const [pageInput, setPageInput] = useState('')

  function handleJumpSubmit(e) {
    e.preventDefault()
    const page = parseInt(pageInput, 10)
    if (!Number.isNaN(page) && page >= 1 && page <= book.lengthPages) {
      onJumpToPage(page)
      setPageInput('')
    }
  }

  return (
    <Modal title="Table of Contents" onClose={onClose}>
      <form className={styles.jumpForm} onSubmit={handleJumpSubmit}>
        <input
          type="number"
          min="1"
          max={book.lengthPages}
          placeholder={`Go to page (1–${book.lengthPages})`}
          value={pageInput}
          onChange={(e) => setPageInput(e.target.value)}
          className={styles.jumpInput}
        />
        <button type="submit" className={styles.jumpButton}>
          Go
        </button>
      </form>

      <ol className={styles.list}>
        {chapters.map((chapter) => (
          <li key={chapter.number}>
            <button className={styles.chapterButton} onClick={() => onJumpToPage(chapter.startPage)}>
              <span>{chapter.title}</span>
              <span className={styles.pageNum}>p. {chapter.startPage}</span>
            </button>
          </li>
        ))}
      </ol>
    </Modal>
  )
}
