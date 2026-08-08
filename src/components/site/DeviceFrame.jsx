import styles from './DeviceFrame.module.css'

export default function DeviceFrame({ children }) {
  return (
    <div className={styles.frame}>
      <div className={styles.screenWrap} id="device-screen-wrap">
        <div className={styles.screen} id="device-screen">
          {children}
        </div>
        <div id="modal-root" className={styles.modalRoot} />
      </div>
    </div>
  )
}
