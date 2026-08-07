const PAGES_PER_CHAPTER = 25

// Synthesizes a table of contents from a book's page count. Supplemental to
// the Book schema (§11), which has no chapter field — kept as a separate
// derived function rather than stored data.
export function getChapters(book) {
  const chapterCount = Math.max(1, Math.round(book.lengthPages / PAGES_PER_CHAPTER))
  return Array.from({ length: chapterCount }, (_, i) => {
    const number = i + 1
    return {
      number,
      title: `Chapter ${number}`,
      startPage: i * PAGES_PER_CHAPTER + 1,
      location: `chapter-${number}`,
    }
  })
}
