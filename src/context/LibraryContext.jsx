import { createContext, useState } from 'react'
import { books as seedBooks, series as seedSeries, collections as seedCollections } from '../data/seed.js'

export const LibraryContext = createContext(null)

let collectionIdCounter = 0

export function LibraryProvider({ children }) {
  const [books, setBooks] = useState(seedBooks)
  const [series] = useState(seedSeries)
  const [collections, setCollections] = useState(seedCollections)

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

  const value = {
    books,
    series,
    collections,
    reorderWantToRead,
    markFinished,
    createCollection,
    rateBook,
    updateProgress,
    startReading,
  }

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>
}
