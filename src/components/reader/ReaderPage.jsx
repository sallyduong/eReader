import { useParams, Link } from 'react-router-dom'
import styles from './ReaderPage.module.css'

export default function ReaderPage() {
  const { bookId } = useParams()

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Reading screen placeholder</h1>
      <p className={styles.subtitle}>
        Routed to book id: <strong>{bookId}</strong>. Real reading surface arrives in Phase 5.
      </p>
      <Link className={styles.link} to="/">
        ← Back to library
      </Link>
    </div>
  )
}
