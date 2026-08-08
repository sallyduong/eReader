import { useEffect, useRef, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useLibrary } from '../../hooks/useLibrary.js'
import { useReaderPrefs } from '../../hooks/useReaderPrefs.js'
import { getChapters } from '../../data/chapters.js'
import { splitTextWithHighlights } from '../../utils/highlightText.js'
import ReaderToolbar from './ReaderToolbar.jsx'
import ReaderHeader from './ReaderHeader.jsx'
import PacingWidget from './PacingWidget.jsx'
import TableOfContents from './TableOfContents.jsx'
import BookmarksPanel from './BookmarksPanel.jsx'
import ReadingScreenToolbar from './ReadingScreenToolbar.jsx'
import DisplaySettings from './DisplaySettings.jsx'
import Modal from '../shared/Modal.jsx'
import styles from './ReaderPage.module.css'

const PARAGRAPHS_PER_SCREEN = 4
const SWIPE_THRESHOLD = 50
const TAP_MOVE_TOLERANCE = 10
const MINUTES_PER_PAGE = 1.5

const FILLER_PARAGRAPHS = [
  'The room held its quiet the way old rooms do, settled and unhurried, as if it had been waiting for someone to notice it. Outside, the light was doing the thing it did at this hour, turning everything the color of weak tea.',
  "There was a version of this moment she'd imagined a hundred times, and it never looked like this — smaller, plainer, and somehow more true for it. She let the silence sit a while longer before deciding what to do with it.",
  "Somewhere down the hall a door opened and closed, and the sound of it traveled through the house like a held breath finally let go. She counted the seconds out of habit more than worry, an old reflex from a life that had trained her to notice such things.",
  'It occurred to her that she had been waiting for a sign, and that she had probably already missed several. That was usually how it went — the important moments rarely announced themselves, they just quietly rearranged everything after the fact.',
  "The street outside had emptied in that particular way streets do near the end of an afternoon, when everyone with somewhere to be has already gotten there. She stood at the window a moment longer than she needed to, then turned back to the room.",
  'What she remembered afterward was not the conversation itself but the pauses in it — the spaces where either of them could have said something true and chose, instead, to let the moment pass. There would be other chances. There were always other chances, until suddenly there weren\'t.',
  'By the time she reached the kitchen the kettle had already gone cold, which felt like the kind of small failure that shouldn\'t have mattered and somehow did anyway. She put it back on regardless, more out of ritual than thirst.',
  "Her grandmother used to say that a house remembers everything you don't say out loud in it, and she had spent most of her adult life trying to decide whether that was a comfort or a warning. Standing here now, she still wasn't sure.",
  'The letter sat unopened on the table for three days before she finally admitted to herself that the waiting had become its own kind of answer. Some things, once delayed long enough, stop being decisions and start being facts.',
  "He had a way of listening that made you feel like the only interesting thing in the room, which she'd once mistaken for depth and now understood to be a kind of practiced attention, offered a little too easily to be entirely trusted.",
  'The garden had gone wild in the two years since anyone had touched it, and there was something almost defiant in the way it had done so — as if it had simply decided, on its own terms, what it wanted to become.',
  "She was not, by nature, a person who believed in omens. But even she had to admit that the timing of it all felt engineered by something with a very particular sense of humor.",
]

export default function ReaderPage() {
  const { bookId } = useParams()
  const { books, updateProgress, startReading, highlights, addHighlight, removeHighlight } = useLibrary()
  const { brightness, warmth, fontSize, lineSpacing } = useReaderPrefs()
  const book = books.find((b) => b.id === bookId)
  const [showPacing, setShowPacing] = useState(true)
  const [showToolbar, setShowToolbar] = useState(false)
  const [showUniversalSettings, setShowUniversalSettings] = useState(false)
  const [showToc, setShowToc] = useState(false)
  const [showBookmarks, setShowBookmarks] = useState(false)
  const [screenIndex, setScreenIndex] = useState(0)
  const [selectedText, setSelectedText] = useState('')
  const pointerStart = useRef(null)
  const chapterTextRef = useRef(null)

  useEffect(() => {
    const screenEl = document.getElementById('device-screen')
    if (!screenEl) return
    const previousOverflow = screenEl.style.overflowY
    screenEl.style.overflowY = 'hidden'
    return () => {
      screenEl.style.overflowY = previousOverflow
    }
  }, [])

  useEffect(() => {
    function handleSelectionChange() {
      const selection = window.getSelection()
      const text = selection?.toString().trim() ?? ''
      const container = chapterTextRef.current
      if (text && container && selection.anchorNode && container.contains(selection.anchorNode)) {
        setSelectedText(text)
      } else {
        setSelectedText('')
      }
    }
    document.addEventListener('selectionchange', handleSelectionChange)
    return () => document.removeEventListener('selectionchange', handleSelectionChange)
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
  const currentChapterIndex = chapters.findIndex((c, i) => {
    const next = chapters[i + 1]
    return (book.currentPage ?? 0) >= c.startPage && (!next || (book.currentPage ?? 0) < next.startPage)
  })
  const currentChapter = currentChapterIndex >= 0 ? chapters[currentChapterIndex] : chapters[0]
  const nextChapter = chapters[currentChapterIndex + 1]
  const chapterEndPage = nextChapter ? nextChapter.startPage - 1 : book.lengthPages
  const pagesLeftInChapter = Math.max(0, chapterEndPage - (book.currentPage ?? 0))
  const minutesLeftInChapter = Math.max(1, Math.round(pagesLeftInChapter * MINUTES_PER_PAGE))
  const percentRead = Math.round(((book.currentPage ?? 0) / book.lengthPages) * 100)

  const chapterHighlights = highlights.filter((h) => h.bookId === book.id && h.location === currentChapter.location)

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

    // A real text selection means the user was highlighting, not turning pages.
    if (window.getSelection()?.toString().trim()) return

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

  function handleJumpToPage(page) {
    updateProgress(book.id, page)
    setScreenIndex(0)
    setShowToc(false)
    setShowBookmarks(false)
  }

  function handleAddHighlight() {
    addHighlight(book.id, currentChapter.location, selectedText)
    window.getSelection()?.removeAllRanges()
    setSelectedText('')
  }

  return (
    <div className={styles.page} style={{ filter: `brightness(${brightness}%) sepia(${warmth}%)` }}>
      {book.status === 'currently_reading' ? (
        <ReaderHeader
          chapterTitle={currentChapter.title}
          minutesLeft={minutesLeftInChapter}
          onOpenSettings={() => setShowUniversalSettings(true)}
          onOpenToolbar={() => setShowToolbar(true)}
        />
      ) : (
        <ReaderToolbar title={book.title}>
          <button className={styles.navButton} onClick={() => setShowUniversalSettings(true)}>
            ⚙
          </button>
        </ReaderToolbar>
      )}

      {book.status === 'currently_reading' && selectedText && (
        <div className={styles.highlightBanner}>
          <span className={styles.highlightPreview}>
            “{selectedText.length > 50 ? `${selectedText.slice(0, 50)}…` : selectedText}”
          </span>
          <button className={styles.highlightButton} onClick={handleAddHighlight}>
            + Highlight
          </button>
        </div>
      )}

      <div className={styles.body}>
        {book.status === 'currently_reading' && (
          <div
            className={styles.pageArea}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            <div
              ref={chapterTextRef}
              className={styles.chapterText}
              style={{ fontSize: `${fontSize}px`, lineHeight: lineSpacing }}
            >
              {visibleParagraphs.map((paragraph, i) => (
                <p key={screenIndex * PARAGRAPHS_PER_SCREEN + i}>
                  {splitTextWithHighlights(paragraph, chapterHighlights).map((segment, j) =>
                    segment.highlight ? (
                      <mark
                        key={j}
                        className={styles.highlightMark}
                        onPointerUp={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation()
                          removeHighlight(book.id, segment.highlight.location, segment.highlight.text)
                        }}
                        title="Tap to remove highlight"
                      >
                        {segment.text}
                      </mark>
                    ) : (
                      <span key={j}>{segment.text}</span>
                    ),
                  )}
                </p>
              ))}
            </div>
          </div>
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

      {book.status === 'currently_reading' && (
        <div className={styles.footer}>
          <span className={styles.footerTitle}>{book.title}</span>
          <span className={styles.footerPercent}>{percentRead}%</span>
        </div>
      )}

      {book.status === 'currently_reading' && showPacing && (
        <Modal title="Progress" onClose={() => setShowPacing(false)}>
          <PacingWidget book={book} />
        </Modal>
      )}

      {showToolbar && (
        <ReadingScreenToolbar
          onClose={() => setShowToolbar(false)}
          onOpenContents={() => {
            setShowToc(true)
            setShowToolbar(false)
          }}
          onOpenBookmarks={() => {
            setShowBookmarks(true)
            setShowToolbar(false)
          }}
        />
      )}

      {showToc && <TableOfContents book={book} onClose={() => setShowToc(false)} onJumpToPage={handleJumpToPage} />}

      {showBookmarks && (
        <BookmarksPanel book={book} onClose={() => setShowBookmarks(false)} onJumpToPage={handleJumpToPage} />
      )}

      {showUniversalSettings && <DisplaySettings onClose={() => setShowUniversalSettings(false)} />}
    </div>
  )
}
