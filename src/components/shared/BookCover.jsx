import { useState } from 'react'
import CoverPlaceholder from './CoverPlaceholder.jsx'
import styles from './BookCover.module.css'

export default function BookCover({ id, title, coverUrl }) {
  const [failed, setFailed] = useState(false)

  if (!coverUrl || failed) {
    return <CoverPlaceholder id={id} title={title} />
  }

  return (
    <img
      className={styles.cover}
      src={coverUrl}
      alt={`Cover of ${title}`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
