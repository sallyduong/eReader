import { useState } from 'react'
import { useLibrary } from '../../hooks/useLibrary.js'
import Modal from '../shared/Modal.jsx'
import styles from './NewCollectionModal.module.css'

export default function NewCollectionModal({ books, onClose }) {
  const { createCollection } = useLibrary()
  const [name, setName] = useState('')
  const [selectedIds, setSelectedIds] = useState([])

  function toggleBook(id) {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  function handleCreate() {
    if (!name.trim()) return
    createCollection(name.trim(), selectedIds)
    onClose()
  }

  return (
    <Modal title="New Collection" onClose={onClose}>
      <input
        className={styles.input}
        placeholder="Collection name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        autoFocus
      />
      <div className={styles.bookList}>
        {books.map((book) => (
          <label key={book.id} className={styles.bookRow}>
            <input type="checkbox" checked={selectedIds.includes(book.id)} onChange={() => toggleBook(book.id)} />
            <span>{book.title}</span>
          </label>
        ))}
      </div>
      <button className={styles.create} onClick={handleCreate} disabled={!name.trim()}>
        Create collection
      </button>
    </Modal>
  )
}
