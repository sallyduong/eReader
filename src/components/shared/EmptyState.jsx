import styles from './EmptyState.module.css'

export default function EmptyState({ title, message, actionLabel, onAction }) {
  return (
    <div className={styles.empty}>
      <div className={styles.title}>{title}</div>
      {message && <div className={styles.message}>{message}</div>}
      {actionLabel && onAction && (
        <button className={styles.action} onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  )
}
