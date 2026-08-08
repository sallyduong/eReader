import styles from './RatingInput.module.css'

const STAR_COUNT = 5
const STARS = '★★★★★'

export default function RatingInput({ value, onChange }) {
  const fillPercent = ((value ?? 0) / STAR_COUNT) * 100

  return (
    <div className={styles.wrap}>
      <div className={styles.starRow}>
        <div className={styles.starsBase}>{STARS}</div>
        <div className={styles.starsFill} style={{ width: `${fillPercent}%` }}>
          {STARS}
        </div>
      </div>
      <div className={styles.controls}>
        <input
          className={styles.slider}
          type="range"
          min="1"
          max="5"
          step="0.25"
          value={value ?? 3}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label="Rating out of 5"
        />
        <span className={styles.value}>{value != null ? `${value} / 5` : 'Tap to rate'}</span>
      </div>
    </div>
  )
}
