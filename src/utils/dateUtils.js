const MS_PER_DAY = 1000 * 60 * 60 * 24

export function daysBetween(fromIso, toIso) {
  const from = new Date(fromIso)
  const to = new Date(toIso)
  return Math.round((to - from) / MS_PER_DAY)
}

export function addDays(iso, days) {
  const date = new Date(iso)
  date.setDate(date.getDate() + Math.round(days))
  return date
}

export function formatShortDate(value) {
  const date = typeof value === 'string' ? new Date(value) : value
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

export function todayIso() {
  return new Date().toISOString().slice(0, 10)
}
