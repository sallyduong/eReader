// Given a just-finished book, returns up to 3 recommendations: the next
// book in its series, another book by the same author, and a genre-mate
// by a different author — matching the PRD's 3 recommendation types (§6).
export function getRecommendations(book, books) {
  const recommendations = []
  const used = new Set([book.id])

  if (book.seriesId && book.seriesPosition != null) {
    const sequel = books.find(
      (b) => b.seriesId === book.seriesId && b.seriesPosition === book.seriesPosition + 1,
    )
    if (sequel) {
      recommendations.push({ type: 'sequel', book: sequel })
      used.add(sequel.id)
    }
  }

  const sameAuthor = books.find(
    (b) => !used.has(b.id) && b.status !== 'finished' && b.author === book.author,
  )
  if (sameAuthor) {
    recommendations.push({ type: 'same-author', book: sameAuthor })
    used.add(sameAuthor.id)
  }

  const genreMate = books.find(
    (b) =>
      !used.has(b.id) &&
      b.status !== 'finished' &&
      b.author !== book.author &&
      b.genre.some((g) => book.genre.includes(g)),
  )
  if (genreMate) {
    recommendations.push({ type: 'genre-mate', book: genreMate })
    used.add(genreMate.id)
  }

  return recommendations
}
