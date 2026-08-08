import { useLibrary } from '../../hooks/useLibrary.js'
import RatingInput from './RatingInput.jsx'
import styles from './MetadataPanel.module.css'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'long' })
}

export default function MetadataPanel({ book }) {
  const { rateBook } = useLibrary()

  return (
    <div>
      {book.status === 'finished' && (
        <RatingInput value={book.rating} onChange={(rating) => rateBook(book.id, rating)} />
      )}
      <div className={styles.author}>{book.author}</div>
      <dl className={styles.factList}>
        <div className={styles.fact}>
          <dt>Length</dt>
          <dd>{book.lengthPages} pages</dd>
        </div>
        <div className={styles.fact}>
          <dt>Published</dt>
          <dd>{formatDate(book.publishDate)}</dd>
        </div>
        {book.originContext && (
          <div className={styles.fact}>
            <dt>Context</dt>
            <dd>{book.originContext}</dd>
          </div>
        )}
      </dl>
      <p className={styles.description}>{book.description}</p>
    </div>
  )
}
