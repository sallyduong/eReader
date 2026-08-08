import { createContext, useState } from 'react'
import {
  books as seedBooks,
  series as seedSeries,
  collections as seedCollections,
  bookmarks as seedBookmarks,
  highlights as seedHighlights,
} from '../data/seed.js'

export const LibraryContext = createContext(null)

let collectionIdCounter = 0

export function LibraryProvider({ children }) {
  const [books, setBooks] = useState(seedBooks)
  const [series] = useState(seedSeries)
  const [collections, setCollections] = useState(seedCollections)
  const [bookmarks, setBookmarks] = useState(seedBookmarks)
  const [highlights, setHighlights] = useState(seedHighlights)

  function reorderWantToRead(bookId, direction) {
    setCollections((prev) =>
      prev.map((collection) => {
        if (!collection.isBuiltIn) return collection
        const bookIds = [...collection.bookIds]
        const index = bookIds.indexOf(bookId)
        if (index === -1) return collection
        const swapWith = direction === 'up' ? index - 1 : index + 1
        if (swapWith < 0 || swapWith >= bookIds.length) return collection
        ;[bookIds[index], bookIds[swapWith]] = [bookIds[swapWith], bookIds[index]]
        return { ...collection, bookIds }
      }),
    )
  }

  function markFinished(bookId) {
    setBooks((prev) =>
      prev.map((book) => (book.id === bookId ? { ...book, status: 'finished', currentPage: null } : book)),
    )
  }

  function createCollection(name, bookIds) {
    setCollections((prev) => [
      ...prev,
      {
        id: `collection-${Date.now()}-${collectionIdCounter++}`,
        name,
        isBuiltIn: false,
        bookIds,
      },
    ])
  }

  function rateBook(bookId, rating) {
    setBooks((prev) => prev.map((book) => (book.id === bookId ? { ...book, rating } : book)))
  }

  function updateProgress(bookId, currentPage) {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === bookId ? { ...book, currentPage: Math.min(currentPage, book.lengthPages) } : book,
      ),
    )
  }

  function startReading(bookId) {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === bookId ? { ...book, status: 'currently_reading', currentPage: book.currentPage ?? 0 } : book,
      ),
    )
  }

  function addBookmark(bookId, location) {
    setBookmarks((prev) => {
      if (prev.some((b) => b.bookId === bookId && b.location === location)) return prev
      return [...prev, { bookId, location, label: null }]
    })
  }

  function removeBookmark(bookId, location) {
    setBookmarks((prev) => prev.filter((b) => !(b.bookId === bookId && b.location === location)))
  }

  function addHighlight(bookId, location, text) {
    setHighlights((prev) => [...prev, { bookId, location, text, note: null }])
  }

  function removeHighlight(bookId, location, text) {
    setHighlights((prev) =>
      prev.filter((h) => !(h.bookId === bookId && h.location === location && h.text === text)),
    )
  }

  const value = {
    books,
    series,
    collections,
    bookmarks,
    highlights,
    reorderWantToRead,
    markFinished,
    createCollection,
    rateBook,
    updateProgress,
    startReading,
    addBookmark,
    removeBookmark,
    addHighlight,
    removeHighlight,
  }

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>
}
