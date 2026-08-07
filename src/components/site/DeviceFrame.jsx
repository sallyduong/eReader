import styles from './DeviceFrame.module.css'

export default function DeviceFrame({ children }) {
  return (
    <div className={styles.frame}>
      <div className={styles.screen}>{children}</div>
    </div>
  )
}
