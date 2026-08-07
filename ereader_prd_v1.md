# Revive: An E-Reader Software Redesign
### A high-fidelity prototype rethinking the library and reading experience

---

## Summary

Kindle and Kobo have been functionally mature for over a decade, but their software hasn't
meaningfully evolved. After years of daily use across both platforms (Paperwhite, Clara BW,
and their respective apps), the friction isn't in *what* these devices can do — it's in how
much the UI gets in the way of doing it. This project is a high-fidelity prototype that
redesigns two core experiences — the **Library** and the **Reading Screen** — with a single
thesis: **UI friction is why people don't start books, and why they don't finish them.**

This document serves two purposes: it's a case study of the design process, and a build
specification detailed enough to hand directly to an AI coding tool to produce the prototype.

---

# Part 1: Case Study

## 1. The Problem

Both Kindle and Kobo treat reading as a single-threaded, linear activity: one book open at a
time, a flat library to dig through, and minimal sense of momentum. In practice, reading
doesn't work that way:

- **Starting friction.** A "want to read" list is often just a dumping ground. There's no
  sense of priority, no way to see what's most wanted next, and no guidance at the exact
  moment someone finishes a book and needs a next one.
- **Finishing friction.** Progress is shown as a flat percentage with no relationship to a
  goal — a deadline, a book club's pace, or even the reader's own habits. Without a sense of
  "on track" or "falling behind," momentum has nothing to hold onto.
- **In-the-moment friction.** Small interactions — adjusting brightness, switching themes,
  finding a bookmark — routinely pull readers out of flow. On an activity that depends on
  immersion, that's a real cost, not a minor annoyance.

None of this is a hardware limitation. It's a software design problem, which is why this
project scopes to *software only* — no new device, no new engine, just a redesigned
experience layered onto the reading behaviors people already have.

## 2. Who It's For

This is designed for a general reader, not a narrow persona — but "general reader" here
means someone who:
- Reads more than one book at a time (switching between moods/genres rather than finishing
  one before starting the next)
- Keeps a real want-to-read backlog, with some titles wanted more urgently than others
- Sometimes reads on a deadline or with others (a book club), and sometimes reads entirely
  on their own schedule
- Cares enough about *finishing* books that stalling out is a real, felt frustration —
  not just a background statistic

## 3. Design Direction

**Warm & literary.** The interface should feel like a well-loved bookstore or a personal
library, not a productivity app or a device settings menu:
- **Type:** serif for reading content and headers (evokes print, warmth); a clean sans-serif
  reserved for UI chrome/labels so it doesn't compete with book typography
- **Color:** paper and ink tones as the base palette — warm off-whites, cream, muted browns
  and deep greens/burgundies as accents — rather than stark white/black or saturated "app"
  colors
- **Texture over flatness:** subtle paper-like texture or warmth in surfaces is preferable
  to the flat, clinical white of most e-reader software
- **Motion:** page turns and transitions should feel tactile and unhurried, not snappy —
  this is a deliberate contrast to typical app micro-interaction speed

## 4. Thesis

Kindle and Kobo's UI friction causes two specific failure points in the reading lifecycle:

- **People don't start books** — the library is hard to navigate, so a "want to read" book
  never surfaces at the moment someone has time to start it.
- **People don't finish books** — once reading, there's no meaningful sense of pace or
  progress toward a goal, so momentum quietly dies. On top of that, friction in the reading
  UI itself (clunky navigation, fiddly controls) repeatedly pulls readers out of the zone,
  breaking the immersion that keeps someone reading in the first place.

This project scopes two experiences that map directly to those failure points: **Library
View** (starting) and **Reading Screen** (finishing).

---

# Part 2: Product Requirements

## 5. Scope

**Deliverable:** A clickable, high-fidelity web prototype. Content is hardcoded/canned — no
real file parsing, accounts, or backend. The goal is to demonstrate design thinking and
interaction quality, not to ship a working e-reader.

| Area | Status | Notes |
|---|---|---|
| Library View | **In scope** | Full design thesis — see §6 |
| Reading Screen — Progress & pacing | **In scope (P0)** | Core thesis feature — see §7 |
| Reading Screen — In-book navigation | **In scope (P1)** | TOC, bookmarks, jump-to |
| Reading Screen — Customization | **In scope (P2)** | Tiered: theme/dark mode (incl. scheduled auto-switch), brightness, and warmth are quick-access; font and spacing are standard settings — competent, not reinvented |
| Reading Screen — Annotations & highlights | **In scope (P2)** | Present and usable, not a redesign focus |
| Book Metadata | **In scope, not standalone** | Surfaces inline (library cards, reading screen), no dedicated detail screen |
| File Sharing / integrations (Kindle, Calibre, Libby, Goodreads) | **Out of scope** | Library is pre-seeded with canned data |
| Accounts, sync, cloud storage | **Out of scope** | — |
| Real file parsing/rendering (EPUB engine, etc.) | **Out of scope** | Reading screen simulates the experience, doesn't render real files |
| Store / purchasing flows | **Out of scope** | — |
| Educational content: textbooks, magazines, comics | **Out of scope** | Canned library is fiction-only |
| Book club social features (real multi-user) | **Out of scope** | Peer data for pacing is mocked/seeded, not a real social system |

## 6. Library View

### Design principles

Overall, the library should feel less like a flat file directory and more like moving through
a physical library or bookstore — someone can go straight to a book they know they want, but
also browse, stumble onto something from their own shelves, and rediscover a book they'd
forgotten was on their list. Findability and exploration are both first-class goals, not just
search/filter efficiency.

1. **Reading is multi-threaded.** Users read more than one book at a time (e.g., toggling
   between a comedy and a thriller). The library must support 2+ concurrently "active" books,
   not a single resume slot.
2. **The post-finish moment needs a guided next step.** Right after finishing a book, users
   shouldn't be dropped back into an undifferentiated list — they need a surfaced
   recommendation. This can pull from their ranked Want to Read list, but should also
   consider the next book in a series, other books by the same author, or books similar to
   the one just finished.
3. **Want to Read is a ranked, built-in collection**, not a flat bucket — users can see and
   reorder their highest priorities.
4. **Series are grouped, not scattered** — a series reads as one entity on the shelf, not
   loose individual covers.
5. **Standard filtering: by author, genre, date added, reading status, collection, series,
   length, and era/decade.**
6. **Metadata supports decision-making**, surfaced inline (expandable panel on a book card):
   length, publish date, cultural/origin context.
7. **Users can create their own freeform collections** (e.g., "Beach reads," "1950s
   historical fiction") — same underlying mechanism as Want to Read, just user-defined
   instead of built-in.

### Acceptance criteria
- Library view displays 2+ books simultaneously in a "Currently Reading" state; user can
  switch between them without losing place in either.
- Immediately after marking a book finished, the user sees a "what's next" prompt that can
  draw from their ranked Want to Read list, the next book in a series, other books by the
  same author, or similar titles.
- User can dismiss the "what's next" prompt and browse the full library instead — it's a
  suggestion, not a forced redirect.
- Want to Read list supports manual reordering via up/down controls (not drag-and-drop) —
  simpler to implement and more consistent with e-reader interaction patterns.
- Books belonging to the same series are visually grouped as a single unit on the shelf.
- User can filter the library by author, genre, date added, reading status (Currently
  Reading / Want to Read / Finished), collection, series, length, and era/decade.
- Tapping/expanding a book card reveals length, publish date, and cultural context without
  leaving the library view. Either an explicit "collapse" control or dismiss-on-tap-outside
  is acceptable — left to design discretion.
- User can create a new named collection and add books to it from the library view.

## 7. Reading Screen

### 7.1 Progress & Pacing (P0 — core thesis feature)
Reframes raw progress (%) as **goal-oriented pacing**:
- **Deadline-based:** user sets or is assigned a finish-by date (e.g., a book club meeting);
  the reading screen reflects pace-to-deadline, not just percent complete.
- **Peer comparison:** for books with mocked book-club peer data, the reader can see their
  position relative to peers (ahead/behind), sourced from seeded/fake data — no real
  multi-user system required.

**Acceptance criteria:**
- Reading screen displays current pace relative to a set deadline (e.g., "on track to finish
  2 days early" / "behind pace").
- For a book with peer data, reader can see a simple visual comparison of their progress vs.
  peers' progress.
- Progress state persists across the mocked session (i.e., doesn't reset on navigation).

### 7.2 In-Book Navigation (P1)
- Table of contents, bookmarks, jump-to-location.
- Solid, expected execution — not a reinvention.

### 7.3 Customization (P2)

**Tier 1 — quick access (must be reachable in 2 clicks or fewer from the reading screen):**
- Theme (light/dark) — includes a user-settable "nighttime"/sunset schedule that
  automatically switches to dark mode at a set time, not just a manual toggle.
- Brightness — controlled via a slide gesture on the left sidebar (similar to Kobo's
  interaction). Brightness has a minimum floor above 0%; it must never allow the screen to
  go fully black.
- Warmth (color temperature).

**Tier 2 — standard settings access (deeper in the UI, not optimized for speed):**
- Font, spacing.

A small set of thoughtful defaults/toggles overall, not a full settings system — the tiering
reflects how often/urgently each control is needed mid-read, not a difference in design
effort.

### 7.4 Annotations & Highlights (P2)
- Basic highlight and note-taking interaction, present and usable.
- Not a design focus — competent execution, minimal iteration.

## 8. Non-Goals
- Shipping a real, functional e-reader or file-parsing engine.
- Any real backend, account system, or data persistence beyond the prototype session.
- Supporting non-fiction educational formats (textbooks, magazines, comics).
- Building genuine multi-user/social infrastructure.
- Redesigning file import/export or third-party integrations.

---

# Part 3: Build Specification (for AI-assisted implementation)

## 9. Tech Stack & Architecture
- **Framework:** React (functional components, hooks — no class components).
- **Styling:** component-scoped CSS or CSS-in-JS is fine; avoid a heavy design-system
  dependency given the warm/literary custom aesthetic (utility frameworks like default
  Tailwind tend to push toward a flatter, more "app-like" look — if used, override the
  default palette/type scale rather than using defaults).
- **State:** in-memory React state (Context or component state) is sufficient. No real
  backend, no persistence beyond the session — this is explicitly out of scope (§5).
- **Responsiveness:** must work at both desktop (browser window) and mobile (phone-sized
  viewport) widths. Layouts should adapt rather than having a separate mobile-only build —
  e.g., a multi-column library grid on desktop collapsing to a single/double column on
  mobile, sidebar controls on the reading screen becoming a bottom sheet or overlay on
  mobile.

## 10. Screen / Route Inventory
1. **Library** (`/` or `/library`) — main view; houses Currently Reading, Want to Read,
   Finished, Collections, series grouping, filters/search.
2. **Reading Screen** (`/read/:bookId`) — the reading surface itself, with TOC/bookmark
   navigation, pacing display, and customization controls layered on top (likely as
   overlays/sheets rather than separate routes).
3. **Post-finish prompt** — not a separate route; a modal/overlay triggered from the Library
   or Reading Screen when a book is marked finished.
4. **Metadata panel** — not a separate route; an expandable panel/overlay on a book card
   within the Library.

No account, settings, or onboarding screens are needed (see Non-Goals, §8).

## 11. Data Schema (canned/seed data)

```
Book {
  id: string
  title: string
  author: string
  coverUrl: string
  genre: string[]
  lengthPages: number
  publishDate: string        // ISO date
  originContext: string       // brief cultural/origin note, optional
  description: string
  seriesId: string | null
  seriesPosition: number | null
  dateAdded: string           // ISO date, for "date added" filter
  status: "currently_reading" | "want_to_read" | "finished"
  currentPage: number | null  // null unless currently_reading
  deadline: string | null     // ISO date, optional goal deadline
  peerData: PeerProgress[] | null
}

Series {
  id: string
  title: string
  bookIds: string[]           // ordered by seriesPosition
}

PeerProgress {
  peerName: string
  currentPage: number
}

Collection {
  id: string
  name: string                // e.g. "Beach reads", or built-in "Want to Read"
  isBuiltIn: boolean           // true only for Want to Read
  bookIds: string[]            // ordered list; order = rank for Want to Read
}

Bookmark {
  bookId: string
  location: string             // chapter/page reference
  label: string | null
}

Highlight {
  bookId: string
  location: string
  text: string
  note: string | null
}
```

## 12. Seed Content Requirements
- **15–20 books**, fiction only, spanning multiple genres (comedy and thriller at minimum).
- **At least one 3+ book series**, fully represented, to demo series grouping.
- **Overlap for recommendations:** at least one finished book needs a sequel available, a
  same-author title available, and a genre-mate available — so the post-finish "what's next"
  prompt can demonstrate all three recommendation types (§6, principle 2).
- **Status mix:** 2+ books `currently_reading`, a ranked `want_to_read` list of 5+ books,
  several `finished`.
- **At least one book with `peerData` populated** (2–4 mock peers at varying progress) and a
  `deadline` set, to demonstrate pacing (§7.1).
- **At least one user-created collection** pre-seeded (e.g., "Beach reads") in addition to
  the built-in Want to Read collection.
- Every book needs complete metadata (§11 schema) — no placeholder/lorem ipsum for title,
  author, or description, since metadata quality is part of the design thesis (§6, principle
  6). Cover art can be placeholder/generated imagery.

## 13. Empty & Edge States
- **Library with 0 currently-reading books:** Currently Reading section should have a clear
  empty state prompting the user toward Want to Read, not just a blank space.
- **Want to Read with 1 item:** ranking/reorder controls should not error or look broken with
  a single item (reorder controls can be hidden or disabled).
- **Book with no peer data:** pacing display falls back to deadline-only (or no-goal state)
  gracefully — must not show a broken/empty peer comparison module.
- **Book with no deadline and no peers:** pacing section shows plain progress — this is the
  fallback state, not an error state.
- **Series with only 1 book owned:** series grouping should not visually imply a group of one
  — display as a normal single book card.
- **Filter combination returns 0 results:** library shows an empty-results state, not a blank
  grid.
