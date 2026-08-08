import { createContext, useEffect, useState } from 'react'

export const ReaderPreferencesContext = createContext(null)

const BRIGHTNESS_MIN = 35
const BRIGHTNESS_MAX = 100
const WARMTH_MIN = 0
const WARMTH_MAX = 60

function isWithinNightWindow(start, end) {
  const now = new Date()
  const [startH, startM] = start.split(':').map(Number)
  const [endH, endM] = end.split(':').map(Number)
  const nowMinutes = now.getHours() * 60 + now.getMinutes()
  const startMinutes = startH * 60 + startM
  const endMinutes = endH * 60 + endM
  if (startMinutes === endMinutes) return false
  if (startMinutes < endMinutes) {
    return nowMinutes >= startMinutes && nowMinutes < endMinutes
  }
  // window wraps past midnight
  return nowMinutes >= startMinutes || nowMinutes < endMinutes
}

export function ReaderPreferencesProvider({ children }) {
  const [theme, setTheme] = useState('light')
  const [brightness, setBrightness] = useState(BRIGHTNESS_MAX)
  const [warmth, setWarmth] = useState(0)
  const [nightMode, setNightMode] = useState({ enabled: false, start: '21:00', end: '07:00' })
  const [fontSize, setFontSize] = useState(16)
  const [lineSpacing, setLineSpacing] = useState(1.6)

  useEffect(() => {
    if (!nightMode.enabled) return
    function applySchedule() {
      setTheme(isWithinNightWindow(nightMode.start, nightMode.end) ? 'dark' : 'light')
    }
    applySchedule()
    const interval = setInterval(applySchedule, 60000)
    return () => clearInterval(interval)
  }, [nightMode.enabled, nightMode.start, nightMode.end])

  // Applied app-wide (not just while the Reading Screen is mounted) so Dark
  // Mode persists across the Library too.
  useEffect(() => {
    const wrapEl = document.getElementById('device-screen-wrap')
    if (!wrapEl) return
    wrapEl.setAttribute('data-theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'))
  }

  function updateNightMode(partial) {
    setNightMode((prev) => ({ ...prev, ...partial }))
  }

  const value = {
    theme,
    toggleTheme,
    brightness,
    setBrightness,
    brightnessMin: BRIGHTNESS_MIN,
    brightnessMax: BRIGHTNESS_MAX,
    warmth,
    setWarmth,
    warmthMin: WARMTH_MIN,
    warmthMax: WARMTH_MAX,
    nightMode,
    updateNightMode,
    fontSize,
    setFontSize,
    lineSpacing,
    setLineSpacing,
  }

  return <ReaderPreferencesContext.Provider value={value}>{children}</ReaderPreferencesContext.Provider>
}
