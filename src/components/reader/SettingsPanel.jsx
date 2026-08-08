import { useReaderPrefs } from '../../hooks/useReaderPrefs.js'
import styles from './SettingsPanel.module.css'

const FONT_SIZE_MIN = 12
const FONT_SIZE_MAX = 24
const FONT_SIZE_STEP = 1

const LINE_SPACING_MIN = 1.3
const LINE_SPACING_MAX = 2.0
const LINE_SPACING_STEP = 0.1

function SpacingIcon({ loose }) {
  const gap = loose ? '6px' : '2px'
  return (
    <div className={styles.spacingIcon} style={{ gap }}>
      <span />
      <span />
      <span />
    </div>
  )
}

export default function SettingsPanel() {
  const { fontSize, setFontSize, lineSpacing, setLineSpacing } = useReaderPrefs()

  return (
    <div className={styles.section}>
      <div className={styles.sectionTitle}>Text</div>

      <div className={styles.field}>
        <span className={styles.label}>Font Size</span>
        <div className={styles.stepperRow}>
          <span className={styles.previewSmall}>Aa</span>
          <button
            className={styles.stepButton}
            onClick={() => setFontSize((s) => Math.max(FONT_SIZE_MIN, s - FONT_SIZE_STEP))}
            aria-label="Decrease font size"
          >
            −
          </button>
          <span className={styles.stepperValue}>{fontSize}px</span>
          <button
            className={styles.stepButton}
            onClick={() => setFontSize((s) => Math.min(FONT_SIZE_MAX, s + FONT_SIZE_STEP))}
            aria-label="Increase font size"
          >
            +
          </button>
          <span className={styles.previewLarge}>Aa</span>
        </div>
      </div>

      <div className={styles.field}>
        <span className={styles.label}>Spacing</span>
        <div className={styles.stepperRow}>
          <SpacingIcon loose={false} />
          <button
            className={styles.stepButton}
            onClick={() =>
              setLineSpacing((s) => Math.max(LINE_SPACING_MIN, +(s - LINE_SPACING_STEP).toFixed(1)))
            }
            aria-label="Decrease line spacing"
          >
            −
          </button>
          <span className={styles.stepperValue}>{lineSpacing.toFixed(1)}</span>
          <button
            className={styles.stepButton}
            onClick={() =>
              setLineSpacing((s) => Math.min(LINE_SPACING_MAX, +(s + LINE_SPACING_STEP).toFixed(1)))
            }
            aria-label="Increase line spacing"
          >
            +
          </button>
          <SpacingIcon loose={true} />
        </div>
      </div>
    </div>
  )
}
