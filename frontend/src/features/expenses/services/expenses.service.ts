import { mapExpenseDtoToExpense, mapExpenseDtoToFormValues, mapFormValuesToSaveExpensePayload } from '../model/expense.mapper'
import type { Expense, ExpenseDto, ExpenseFormValues, SaveExpensePayload } from '../model/expense.types'

const BASE_URL = 'http://localhost:3000'
const EXPENSES_URL = `${BASE_URL}/expenses`

type ApiErrorPayload = {
  message?: string
}

type ExpensesListResponse = {
  items: ExpenseDto[]
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let message = `La peticion ha fallado con estado ${response.status}`

    try {
      const errorPayload = (await response.json()) as ApiErrorPayload

      if (errorPayload.message) {
        message = errorPayload.message
      }
    } catch {
      message = `La peticion ha fallado con estado ${response.status}`
    }

    throw new Error(message)
  }

  return response.json() as Promise<T>
}

export async function getExpenses(): Promise<Expense[]> {
  const response = await fetch(EXPENSES_URL)
  const data = await handleResponse<ExpensesListResponse>(response)

  return data.items.map(mapExpenseDtoToExpense)
}

export async function getExpenseById(id: string): Promise<ExpenseFormValues> {
  const response = await fetch(`${EXPENSES_URL}/${id}`)
  const data = await handleResponse<ExpenseDto>(response)

  return mapExpenseDtoToFormValues(data)
}

export async function createExpense(values: ExpenseFormValues): Promise<void> {
  const payload = mapFormValuesToSaveExpensePayload(values)

  await saveExpense(EXPENSES_URL, 'POST', payload)
}

export async function updateExpense(id: string, values: ExpenseFormValues): Promise<void> {
  const payload = mapFormValuesToSaveExpensePayload(values)

  await saveExpense(`${EXPENSES_URL}/${id}`, 'PUT', payload)
}

async function saveExpense(url: string, method: 'POST' | 'PUT', payload: SaveExpensePayload): Promise<void> {
  const response = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  await handleResponse(response)
}
