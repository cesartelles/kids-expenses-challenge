import type { Expense, ExpenseDto, ExpenseFormValues, SaveExpensePayload } from './expense.types'

function getExpenseDate(dto: ExpenseDto): string {
  return dto.date ?? dto.expenseDate ?? ''
}

export function mapExpenseDtoToExpense(dto: ExpenseDto): Expense {
  return {
    id: dto.id,
    title: dto.title,
    amount: dto.amount,
    category: dto.category,
    expenseDate: getExpenseDate(dto),
    notes: dto.notes ?? '',
  }
}

export function mapExpenseDtoToFormValues(dto: ExpenseDto): ExpenseFormValues {
  return {
    title: dto.title,
    amount: dto.amount,
    category: dto.category,
    expenseDate: getExpenseDate(dto),
    notes: dto.notes ?? '',
  }
}

export function mapFormValuesToSaveExpensePayload(values: ExpenseFormValues): SaveExpensePayload {
  return {
    title: values.title.trim(),
    amount: Number(values.amount),
    category: values.category.trim(),
    date: values.expenseDate,
    notes: values.notes.trim() || undefined,
  }
}
