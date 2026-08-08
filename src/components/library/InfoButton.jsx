import { useState } from 'react'
import Modal from '../shared/Modal.jsx'
import MetadataPanel from './MetadataPanel.jsx'
import styles from './InfoButton.module.css'

export default function InfoButton({ book, onMarkFinished }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        className={styles.button}
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          setOpen(true)
        }}
        aria-label={`Options for ${book.title}`}
      >
        <span className={styles.visual}>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </span>
      </button>
      {open && (
        <Modal title={book.title} onClose={() => setOpen(false)} size="large">
          <MetadataPanel book={book} />
          {onMarkFinished && (
            <button
              className={styles.finishButton}
              onClick={() => {
                onMarkFinished(book)
                setOpen(false)
              }}
            >
              ✓ Mark finished
            </button>
          )}
        </Modal>
      )}
    </>
  )
}
