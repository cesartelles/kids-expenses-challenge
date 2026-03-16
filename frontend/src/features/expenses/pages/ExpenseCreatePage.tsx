import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ExpenseForm } from '../components/ExpenseForm'
import { createExpense } from '../services/expenses.service'
import type { ExpenseFormValues } from '../model/expense.types'

export function ExpenseCreatePage() {
  const navigate = useNavigate()
  const [submitError, setSubmitError] = useState<string | null>(null)

  const handleCreate = async (values: ExpenseFormValues) => {
    setSubmitError(null)

    try {
      await createExpense(values)
      navigate('/expenses')
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Ha ocurrido un error al crear el gasto.')
    }
  }

  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        <div className="space-y-3">
          <Link className="inline-flex text-sm font-medium text-sky-700 hover:text-sky-800" to="/expenses">
            Volver a gastos
          </Link>
          <div>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">Crear gasto</h1>
          </div>
        </div>

        <ExpenseForm onSubmit={handleCreate} submitError={submitError} submitLabel="Crear gasto" />
      </div>
    </main>
  )
}
