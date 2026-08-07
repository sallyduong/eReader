import { createContext, useState } from 'react'
import { books as seedBooks, series as seedSeries, collections as seedCollections } from '../data/seed.js'

export const LibraryContext = createContext(null)

export function LibraryProvider({ children }) {
  const [books] = useState(seedBooks)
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

  const value = { books, series, collections, reorderWantToRead }

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>
}
