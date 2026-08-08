import { useContext } from 'react'
import { ReaderPreferencesContext } from '../context/ReaderPreferencesContext.jsx'

export function useReaderPrefs() {
  const context = useContext(ReaderPreferencesContext)
  if (!context) {
    throw new Error('useReaderPrefs must be used within a ReaderPreferencesProvider')
  }
  return context
}
