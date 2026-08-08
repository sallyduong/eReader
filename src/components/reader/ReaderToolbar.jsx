import { Link } from 'react-router-dom'
import styles from './ReaderToolbar.module.css'

export default function ReaderToolbar({ title, children }) {
  return (
    <div className={styles.toolbar}>
      <Link to="/" className={styles.back}>
        ← Library
      </Link>
      <h1 className={styles.title}>{title}</h1>
      {children && <div className={styles.actions}>{children}</div>}
    </div>
  )
}
