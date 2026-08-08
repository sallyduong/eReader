import Modal from '../shared/Modal.jsx'
import { getChapters } from '../../data/chapters.js'
import styles from './TableOfContents.module.css'

export default function TableOfContents({ book, onClose, onJumpToPage }) {
  const chapters = getChapters(book)

  return (
    <Modal title="Table of Contents" onClose={onClose}>
      <ol className={styles.list}>
        {chapters.map((chapter) => (
          <li key={chapter.number}>
            <button className={styles.chapterButton} onClick={() => onJumpToPage(chapter.startPage)}>
              <span>{chapter.title}</span>
              <span className={styles.pageNum}>{chapter.startPage}</span>
            </button>
          </li>
        ))}
      </ol>
    </Modal>
  )
}
