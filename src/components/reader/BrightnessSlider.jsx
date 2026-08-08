import { useReaderPrefs } from '../../hooks/useReaderPrefs.js'
import styles from './BrightnessSlider.module.css'

export default function BrightnessSlider() {
  const { brightness, setBrightness, brightnessMin, brightnessMax } = useReaderPrefs()

  return (
    <div className={styles.row}>
      <span className={styles.label}>Brightness</span>
      <input
        type="range"
        min={brightnessMin}
        max={brightnessMax}
        value={brightness}
        onChange={(e) => setBrightness(Number(e.target.value))}
        className={styles.slider}
      />
      <span className={styles.value}>{brightness}%</span>
    </div>
  )
}
