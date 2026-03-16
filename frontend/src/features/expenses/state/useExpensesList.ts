import { useContext } from 'react'
import { ExpensesListContext } from './ExpensesListProvider'

export function useExpensesList() {
  const context = useContext(ExpensesListContext)

  if (!context) {
    throw new Error('useExpensesList debe usarse dentro de ExpensesListProvider')
  }

  return context
}
