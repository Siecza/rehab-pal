import { useContext } from 'react'
import { ThemeProviderContext } from './ThemeContext'

export const useThemeProvider = () => {
  const context = useContext(ThemeProviderContext)

  if (!context) {
    throw new Error( 'useThemeProvider must be used within a ThemeProvider')
  }

  return context
}