import { Link } from 'react-router-dom'
import styles from './LibraryPage.module.css'

export default function LibraryPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Your library</h1>
      <p className={styles.subtitle}>Phase 1 checkpoint — palette, type, and routing are live.</p>
      <div className={styles.placeholderCard}>
        <p>Book shelves will render here starting in Phase 2.</p>
        <Link className={styles.link} to="/read/demo">
          Open a reading screen placeholder →
        </Link>
      </div>
    </div>
  )
}
