import { daysBetween, addDays, todayIso } from '../utils/dateUtils.js'

// Reframes raw progress as goal-oriented pacing (PRD §7.1). Three fallback
// tiers depending on what data a book has: deadline + peers, deadline only,
// or plain progress with no goal at all.
export function usePacing(book) {
  const progressFraction = book.currentPage != null ? book.currentPage / book.lengthPages : 0

  if (!book.deadline) {
    return { tier: 'plain', progressFraction }
  }

  const today = todayIso()
  const daysElapsed = Math.max(1, daysBetween(book.dateAdded, today))
  const daysRemaining = daysBetween(today, book.deadline)
  const pagesPerDay = (book.currentPage ?? 0) / daysElapsed
  const remainingPages = Math.max(0, book.lengthPages - (book.currentPage ?? 0))
  const daysNeeded = pagesPerDay > 0 ? remainingPages / pagesPerDay : Infinity
  const projectedFinishDate = addDays(today, daysNeeded)
  const deadlineDate = new Date(book.deadline)
  const diffDays = Math.round((deadlineDate - projectedFinishDate) / (1000 * 60 * 60 * 24))
  const status = diffDays >= 0 ? 'ahead' : 'behind'

  const peerComparison = book.peerData?.length
    ? book.peerData.map((peer) => ({
        ...peer,
        aheadOfUser: peer.currentPage > (book.currentPage ?? 0),
      }))
    : null

  return {
    tier: peerComparison ? 'deadline-and-peers' : 'deadline-only',
    progressFraction,
    daysRemaining,
    status,
    diffDays: Math.abs(diffDays),
    projectedFinishDate,
    peerComparison,
  }
}
