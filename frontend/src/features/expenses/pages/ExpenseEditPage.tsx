import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ExpenseForm } from '../components/ExpenseForm'
import { getExpenseById, updateExpense } from '../services/expenses.service'
import type { ExpenseFormValues, ExpensesStatus } from '../model/expense.types'

export function ExpenseEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [status, setStatus] = useState<ExpensesStatus>('idle')
  const [defaultValues, setDefaultValues] = useState<ExpenseFormValues | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)

  useEffect(() => {
    const loadExpense = async () => {
      if (!id) {
        setStatus('error')
        return
      }

      setStatus('loading')

      try {
        const expense = await getExpenseById(id)
        setDefaultValues(expense)
        setStatus('success')
      } catch {
        setStatus('error')
      }
    }

    void loadExpense()
  }, [id])

  const handleUpdate = async (values: ExpenseFormValues) => {
    if (!id) {
      return
    }

    setSubmitError(null)

    try {
      await updateExpense(id, values)
      navigate('/expenses')
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Ha ocurrido un error al actualizar el gasto.')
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
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">Editar gasto</h1>
          </div>
        </div>

        {status === 'loading' ? <div className="rounded-md border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-600">Cargando gasto...</div> : null}

        {status === 'error' ? (
          <div className="rounded-md border border-rose-200 bg-rose-50 px-4 py-4 text-sm text-rose-700">
            Ha ocurrido un error al cargar el gasto.
          </div>
        ) : null}

        {status === 'success' && defaultValues ? (
          <ExpenseForm
            defaultValuesFromApi={defaultValues}
            onSubmit={handleUpdate}
            submitError={submitError}
            submitLabel="Actualizar gasto"
          />
        ) : null}
      </div>
    </main>
  )
}
