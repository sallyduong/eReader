import { useMemo, useState } from 'react'
import { useLibrary } from '../../hooks/useLibrary.js'
import { LENGTH_BUCKETS, DATE_ADDED_BUCKETS, DEFAULT_FILTERS, getDecade, hasActiveFilters } from '../../utils/filterUtils.js'
import Modal from '../shared/Modal.jsx'
import styles from './FilterBar.module.css'

const STATUS_OPTIONS = [
  { id: 'currently_reading', label: 'Currently Reading' },
  { id: 'want_to_read', label: 'Want to Read' },
  { id: 'finished', label: 'Finished' },
]

export default function FilterBar({ filters, onChange }) {
  const { books, collections, series } = useLibrary()
  const [open, setOpen] = useState(false)

  const authors = useMemo(() => [...new Set(books.map((b) => b.author))].sort(), [books])
  const genres = useMemo(() => [...new Set(books.flatMap((b) => b.genre))].sort(), [books])
  const eras = useMemo(() => [...new Set(books.map((b) => getDecade(b.publishDate)))].sort(), [books])

  function setFilter(key, value) {
    onChange({ ...filters, [key]: value })
  }

  const active = hasActiveFilters(filters)

  return (
    <>
      <button className={styles.toggle} onClick={() => setOpen(true)}>
        Filters{active ? ' •' : ''}
      </button>

      {open && (
        <Modal title="Filters" onClose={() => setOpen(false)}>
          {active && (
            <button className={styles.clear} onClick={() => onChange(DEFAULT_FILTERS)}>
              Clear all
            </button>
          )}

          <div className={styles.panel}>
            <div className={styles.field}>
              <label htmlFor="filter-status">Status</label>
              <select
                id="filter-status"
                value={filters.status}
                onChange={(e) => setFilter('status', e.target.value)}
              >
                <option value="all">All</option>
                {STATUS_OPTIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="filter-author">Author</label>
              <select
                id="filter-author"
                value={filters.author}
                onChange={(e) => setFilter('author', e.target.value)}
              >
                <option value="all">All</option>
                {authors.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="filter-genre">Genre</label>
              <select id="filter-genre" value={filters.genre} onChange={(e) => setFilter('genre', e.target.value)}>
                <option value="all">All</option>
                {genres.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="filter-collection">Collection</label>
              <select
                id="filter-collection"
                value={filters.collection}
                onChange={(e) => setFilter('collection', e.target.value)}
              >
                <option value="all">All</option>
                {collections.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="filter-series">Series</label>
              <select
                id="filter-series"
                value={filters.series}
                onChange={(e) => setFilter('series', e.target.value)}
              >
                <option value="all">All</option>
                {series.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="filter-length">Length</label>
              <select
                id="filter-length"
                value={filters.length}
                onChange={(e) => setFilter('length', e.target.value)}
              >
                <option value="all">All</option>
                {LENGTH_BUCKETS.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="filter-era">Era</label>
              <select id="filter-era" value={filters.era} onChange={(e) => setFilter('era', e.target.value)}>
                <option value="all">All</option>
                {eras.map((e) => (
                  <option key={e} value={e}>
                    {e}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="filter-date-added">Date added</label>
              <select
                id="filter-date-added"
                value={filters.dateAdded}
                onChange={(e) => setFilter('dateAdded', e.target.value)}
              >
                <option value="all">All</option>
                {DATE_ADDED_BUCKETS.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Modal>
      )}
    </>
  )
}
