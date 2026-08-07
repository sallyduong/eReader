import DeviceFrame from './DeviceFrame.jsx'
import styles from './PageShell.module.css'

export default function PageShell({ children }) {
  return (
    <div className={styles.page}>
      <div className={styles.contextSection}>
        <p className={styles.placeholderLabel}>Case study intro text goes here.</p>
      </div>

      <DeviceFrame>{children}</DeviceFrame>

      <div className={styles.contextSection}>
        <p className={styles.placeholderLabel}>Additional context/write-up goes here.</p>
      </div>
    </div>
  )
}
