import React, { createContext, useContext } from 'react'

const ThemeContext = createContext({ setTheme: () => {} })

export function ThemeProvider({ children }) {
  const setTheme = (theme = {}) => {
    const root = document.documentElement
    const vars = {
      '--primary': theme.primary || '#667eea',
      '--primary-dark': theme.primaryDark || '#764ba2',
      '--primary-light': theme.primaryLight || 'rgba(102,126,234,0.12)',
      '--teal': theme.teal || '#20c2ad',
      '--bg': theme.bg || '#ffffff',
      '--text': theme.text || '#333333'
    }
    Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v))
  }

  React.useEffect(() => {
    setTheme()
  }, [])

  return (
    <ThemeContext.Provider value={{ setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
