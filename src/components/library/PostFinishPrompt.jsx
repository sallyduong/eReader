import { Link } from 'react-router-dom'
import Modal from '../shared/Modal.jsx'
import BookCover from '../shared/BookCover.jsx'
import { getRecommendations } from '../../utils/recommendationUtils.js'
import styles from './PostFinishPrompt.module.css'

const TYPE_LABEL = {
  sequel: 'Next in the series',
  'same-author': 'More from this author',
  'genre-mate': 'If you liked this',
}

export default function PostFinishPrompt({ book, books, onDismiss }) {
  const recommendations = getRecommendations(book, books)

  return (
    <Modal title={`Finished “${book.title}”`} onClose={onDismiss}>
      <p className={styles.intro}>Nice work. Here's what to pick up next:</p>

      {recommendations.length === 0 ? (
        <p className={styles.empty}>No specific recommendation yet — browse your library for what's next.</p>
      ) : (
        <ul className={styles.list}>
          {recommendations.map((rec) => (
            <li key={rec.book.id} className={styles.item}>
              <Link to={`/read/${rec.book.id}`} className={styles.coverWrap} onClick={onDismiss}>
                <BookCover id={rec.book.id} title={rec.book.title} coverUrl={rec.book.coverUrl} />
              </Link>
              <div>
                <div className={styles.type}>{TYPE_LABEL[rec.type]}</div>
                <div className={styles.title}>{rec.book.title}</div>
                <div className={styles.author}>{rec.book.author}</div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <button className={styles.browse} onClick={onDismiss}>
        Browse the full library instead
      </button>
    </Modal>
  )
}
