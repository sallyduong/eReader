export const LENGTH_BUCKETS = [
  { id: 'short', label: 'Short (< 350pg)', test: (pages) => pages < 350 },
  { id: 'medium', label: 'Medium (350–500pg)', test: (pages) => pages >= 350 && pages <= 500 },
  { id: 'long', label: 'Long (500pg+)', test: (pages) => pages > 500 },
]

export const DATE_ADDED_BUCKETS = [
  { id: 'last30', label: 'Last 30 days', maxDays: 30 },
  { id: 'last90', label: 'Last 90 days', maxDays: 90 },
  { id: 'older', label: 'Older', maxDays: Infinity },
]

export function getLengthBucket(pages) {
  return LENGTH_BUCKETS.find((bucket) => bucket.test(pages))?.id ?? 'medium'
}

export function getDecade(publishDate) {
  const year = new Date(publishDate).getFullYear()
  return `${Math.floor(year / 10) * 10}s`
}

export function getDateAddedBucket(dateAdded, today = new Date()) {
  const diffDays = Math.floor((today - new Date(dateAdded)) / (1000 * 60 * 60 * 24))
  if (diffDays <= 30) return 'last30'
  if (diffDays <= 90) return 'last90'
  return 'older'
}

export const DEFAULT_FILTERS = {
  author: 'all',
  genre: 'all',
  status: 'all',
  collection: 'all',
  series: 'all',
  length: 'all',
  era: 'all',
  dateAdded: 'all',
}

export function hasActiveFilters(filters) {
  return Object.values(filters).some((value) => value !== 'all')
}

export function filterBooks(books, filters, { collections = [] } = {}) {
  return books.filter((book) => {
    if (filters.author !== 'all' && book.author !== filters.author) return false
    if (filters.genre !== 'all' && !book.genre.includes(filters.genre)) return false
    if (filters.status !== 'all' && book.status !== filters.status) return false
    if (filters.series !== 'all' && book.seriesId !== filters.series) return false
    if (filters.length !== 'all' && getLengthBucket(book.lengthPages) !== filters.length) return false
    if (filters.era !== 'all' && getDecade(book.publishDate) !== filters.era) return false
    if (filters.dateAdded !== 'all' && getDateAddedBucket(book.dateAdded) !== filters.dateAdded) return false
    if (filters.collection !== 'all') {
      const collection = collections.find((c) => c.id === filters.collection)
      if (!collection || !collection.bookIds.includes(book.id)) return false
    }
    return true
  })
}
