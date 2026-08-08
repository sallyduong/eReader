import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { LibraryProvider } from './context/LibraryContext.jsx'
import { ReaderPreferencesProvider } from './context/ReaderPreferencesContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <LibraryProvider>
        <ReaderPreferencesProvider>
          <App />
        </ReaderPreferencesProvider>
      </LibraryProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
