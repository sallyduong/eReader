import styles from './CoverPlaceholder.module.css'

const TONE_COUNT = 6

function toneIndexFor(id) {
  let sum = 0
  for (let i = 0; i < id.length; i++) sum += id.charCodeAt(i)
  return (sum % TONE_COUNT) + 1
}

export default function CoverPlaceholder({ id, title }) {
  return (
    <div className={styles.cover} style={{ background: `var(--cover-${toneIndexFor(id)})` }}>
      <span className={styles.title}>{title}</span>
    </div>
  )
}
