import { useEffect, useRef, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useLibrary } from '../../hooks/useLibrary.js'
import { getChapters } from '../../data/chapters.js'
import ReaderToolbar from './ReaderToolbar.jsx'
import PacingWidget from './PacingWidget.jsx'
import Modal from '../shared/Modal.jsx'
import styles from './ReaderPage.module.css'

const ADVANCE_PAGES = 10
const PARAGRAPHS_PER_SCREEN = 3
const SWIPE_THRESHOLD = 50
const TAP_MOVE_TOLERANCE = 10

const FILLER_PARAGRAPHS = [
  'The room held its quiet the way old rooms do, settled and unhurried, as if it had been waiting for someone to notice it. Outside, the light was doing the thing it did at this hour, turning everything the color of weak tea.',
  "There was a version of this moment she'd imagined a hundred times, and it never looked like this — smaller, plainer, and somehow more true for it. She let the silence sit a while longer before deciding what to do with it.",
  "Somewhere down the hall a door opened and closed, and the sound of it traveled through the house like a held breath finally let go. She counted the seconds out of habit more than worry, an old reflex from a life that had trained her to notice such things.",
  'It occurred to her that she had been waiting for a sign, and that she had probably already missed several. That was usually how it went — the important moments rarely announced themselves, they just quietly rearranged everything after the fact.',
  "The street outside had emptied in that particular way streets do near the end of an afternoon, when everyone with somewhere to be has already gotten there. She stood at the window a moment longer than she needed to, then turned back to the room.",
  'What she remembered afterward was not the conversation itself but the pauses in it — the spaces where either of them could have said something true and chose, instead, to let the moment pass. There would be other chances. There were always other chances, until suddenly there weren\'t.',
]

export default function ReaderPage() {
  const { bookId } = useParams()
  const { books, updateProgress, startReading } = useLibrary()
  const book = books.find((b) => b.id === bookId)
  const [showPacing, setShowPacing] = useState(true)
  const [screenIndex, setScreenIndex] = useState(0)
  const pointerStart = useRef(null)

  useEffect(() => {
    const screenEl = document.getElementById('device-screen')
    if (!screenEl) return
    const previousOverflow = screenEl.style.overflowY
    screenEl.style.overflowY = 'hidden'
    return () => {
      screenEl.style.overflowY = previousOverflow
    }
  }, [])

  if (!book) {
    return (
      <div className={styles.notFound}>
        <p>Book not found.</p>
        <Link to="/">← Back to library</Link>
      </div>
    )
  }

  const chapters = getChapters(book)
  const currentChapter =
    chapters.find((c, i) => {
      const next = chapters[i + 1]
      return (book.currentPage ?? 0) >= c.startPage && (!next || (book.currentPage ?? 0) < next.startPage)
    }) ?? chapters[0]

  const totalScreens = Math.ceil(FILLER_PARAGRAPHS.length / PARAGRAPHS_PER_SCREEN)
  const visibleParagraphs = FILLER_PARAGRAPHS.slice(
    screenIndex * PARAGRAPHS_PER_SCREEN,
    screenIndex * PARAGRAPHS_PER_SCREEN + PARAGRAPHS_PER_SCREEN,
  )

  function goToNextScreen() {
    setScreenIndex((i) => Math.min(totalScreens - 1, i + 1))
  }

  function goToPrevScreen() {
    setScreenIndex((i) => Math.max(0, i - 1))
  }

  function handlePointerDown(e) {
    pointerStart.current = { x: e.clientX, y: e.clientY }
  }

  function handlePointerUp(e) {
    if (!pointerStart.current) return
    const deltaX = e.clientX - pointerStart.current.x
    const deltaY = e.clientY - pointerStart.current.y
    const rect = e.currentTarget.getBoundingClientRect()
    const tapX = pointerStart.current.x - rect.left
    pointerStart.current = null

    if (Math.abs(deltaX) >= SWIPE_THRESHOLD && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) goToNextScreen()
      else goToPrevScreen()
      return
    }

    if (Math.abs(deltaX) < TAP_MOVE_TOLERANCE && Math.abs(deltaY) < TAP_MOVE_TOLERANCE) {
      if (tapX < rect.width * 0.25) goToPrevScreen()
      else if (tapX > rect.width * 0.75) goToNextScreen()
    }
  }

  return (
    <div className={styles.page}>
      {book.status === 'currently_reading' && (
        <div className={styles.advanceBanner}>
          <button
            className={styles.advanceButton}
            onClick={() => updateProgress(book.id, (book.currentPage ?? 0) + ADVANCE_PAGES)}
            disabled={(book.currentPage ?? 0) >= book.lengthPages}
          >
            + {ADVANCE_PAGES} pages →
          </button>
          <span className={styles.advanceHint}>Simulates reading forward</span>
        </div>
      )}

      <ReaderToolbar title={book.title} />

      <div className={styles.body}>
        {book.status === 'currently_reading' && (
          <>
            <div
              className={styles.pageArea}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
            >
              <div className={styles.chapterHeading}>{currentChapter.title}</div>
              <div className={styles.chapterText}>
                {visibleParagraphs.map((paragraph, i) => (
                  <p key={screenIndex * PARAGRAPHS_PER_SCREEN + i}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className={styles.screenIndicator}>
              {screenIndex + 1} / {totalScreens}
            </div>
          </>
        )}

        {book.status === 'want_to_read' && (
          <div className={styles.meta}>
            <div className={styles.author}>{book.author}</div>
            <p className={styles.description}>{book.description}</p>
            <button className={styles.startButton} onClick={() => startReading(book.id)}>
              Start Reading
            </button>
          </div>
        )}

        {book.status === 'finished' && (
          <div className={styles.meta}>
            <div className={styles.author}>{book.author}</div>
            <span className={styles.finishedBadge}>✓ Finished</span>
            <p className={styles.description}>{book.description}</p>
          </div>
        )}
      </div>

      {book.status === 'currently_reading' && showPacing && (
        <Modal title="Progress" onClose={() => setShowPacing(false)}>
          <PacingWidget book={book} />
        </Modal>
      )}
    </div>
  )
}
