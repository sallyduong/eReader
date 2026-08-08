import { useReaderPrefs } from '../../hooks/useReaderPrefs.js'
import Modal from '../shared/Modal.jsx'
import SettingsPanel from './SettingsPanel.jsx'
import styles from './ReadingScreenToolbar.module.css'

export default function ReadingScreenToolbar({ onClose, onOpenContents, onOpenBookmarks }) {
  const { fontSize, lineSpacing } = useReaderPrefs()

  return (
    <Modal title="Reading Screen Toolbar" onClose={onClose}>
      <div className={styles.linkRow}>
        <button className={styles.linkButton} onClick={onOpenContents}>
          Contents
        </button>
        <button className={styles.linkButton} onClick={onOpenBookmarks}>
          Bookmarks
        </button>
      </div>
      <div className={styles.divider} />

      <div className={styles.preview} style={{ fontSize: `${fontSize}px`, lineHeight: lineSpacing }}>
        The quick brown fox jumps over the lazy dog.
      </div>

      <SettingsPanel />
    </Modal>
  )
}
