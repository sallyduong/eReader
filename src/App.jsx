import { Routes, Route } from 'react-router-dom'
import PageShell from './components/site/PageShell.jsx'
import LibraryPage from './components/library/LibraryPage.jsx'
import ReaderPage from './components/reader/ReaderPage.jsx'

export default function App() {
  return (
    <PageShell>
      <Routes>
        <Route path="/" element={<LibraryPage />} />
        <Route path="/read/:bookId" element={<ReaderPage />} />
      </Routes>
    </PageShell>
  )
}
