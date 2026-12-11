import { useContext } from 'react'
import { DataContext } from './ecotrace-context'

export function useEcoTrace() {
  const context = useContext(DataContext)
  if (!context) throw new Error('useEcoTrace must be used within DataProvider')
  return context
}
