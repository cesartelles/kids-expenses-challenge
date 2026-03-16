export type ExpensesStatus = 'idle' | 'loading' | 'success' | 'error'

export type ExpenseFilters = {
  category: string
}

export type Expense = {
  id: string
  title: string
  amount: number
  category: string
  expenseDate: string
  notes?: string
}

export type ExpenseDto = {
  id: string
  title: string
  amount: number
  category: string
  date?: string
  expenseDate?: string
  notes?: string | null
}

export type ExpenseFormValues = {
  title: string
  amount: number
  category: string
  expenseDate: string
  notes: string
}

export type SaveExpensePayload = {
  title: string
  amount: number
  category: string
  date: string
  notes?: string
}

export type ExpensesListState = {
  status: ExpensesStatus
  items: Expense[]
  filters: ExpenseFilters
}

export type ExpensesListContextValue = ExpensesListState & {
  loadExpenses: () => Promise<void>
  applyFilters: (category: string) => void
}

export const EXPENSE_CATEGORIES = ['food', 'transport', 'education', 'entertainment', 'health'] as const
