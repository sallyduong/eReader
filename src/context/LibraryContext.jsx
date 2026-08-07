import { createContext, useState } from 'react'
import { books as seedBooks, series as seedSeries, collections as seedCollections } from '../data/seed.js'

export const LibraryContext = createContext(null)

export function LibraryProvider({ children }) {
  const [books] = useState(seedBooks)
  const [series] = useState(seedSeries)
  const [collections] = useState(seedCollections)

  const value = { books, series, collections }

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>
}
