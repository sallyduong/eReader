import { useReaderPrefs } from '../../hooks/useReaderPrefs.js'
import styles from './ThemeWarmthControls.module.css'

export default function ThemeWarmthControls() {
  const { theme, toggleTheme, warmth, setWarmth, warmthMin, warmthMax, nightMode, updateNightMode } =
    useReaderPrefs()

  return (
    <div className={styles.section}>
      <div className={styles.row}>
        <span className={styles.label}>Dark Mode</span>
        <button
          className={styles.toggleSwitch}
          data-on={theme === 'dark'}
          onClick={toggleTheme}
          aria-pressed={theme === 'dark'}
          aria-label="Toggle dark mode"
        >
          <span className={styles.toggleKnob} />
        </button>
      </div>

      <div className={styles.row}>
        <label className={styles.checkboxRow}>
          <input
            type="checkbox"
            checked={nightMode.enabled}
            onChange={(e) => updateNightMode({ enabled: e.target.checked })}
          />
          <span>Scheduled Night Time</span>
        </label>

        {nightMode.enabled && (
          <div className={styles.inlineSchedule}>
            <input
              type="time"
              value={nightMode.start}
              onChange={(e) => updateNightMode({ start: e.target.value })}
            />
            <span className={styles.scheduleSeparator}>–</span>
            <input type="time" value={nightMode.end} onChange={(e) => updateNightMode({ end: e.target.value })} />
          </div>
        )}
      </div>

      <div className={styles.row}>
        <span className={styles.label}>Warmth</span>
        <input
          type="range"
          min={warmthMin}
          max={warmthMax}
          value={warmth}
          onChange={(e) => setWarmth(Number(e.target.value))}
          className={styles.warmthSlider}
        />
      </div>
    </div>
  )
}
