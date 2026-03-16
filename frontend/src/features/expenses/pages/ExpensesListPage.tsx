import { Link } from 'react-router-dom'
import { ExpenseFilter } from '../components/ExpenseFilter'
import { ExpensesTable } from '../components/ExpensesTable'
import { ExpensesListProvider } from '../state/ExpensesListProvider'
import { useExpensesList } from '../state/useExpensesList'

export function ExpensesListPage() {
  return (
    <ExpensesListProvider>
      <ExpensesListPageContent />
    </ExpensesListProvider>
  )
}

function ExpensesListPageContent() {
  const { items, status } = useExpensesList()

  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header className="flex items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Gastos</h1>
          </div>

          <Link
            className="inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
            to="/expenses/new"
          >
            Nuevo gasto
          </Link>
        </header>

        <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Listado de gastos</h2>
              <p className="mt-1 text-sm text-slate-500">{items.length} gastos registrados</p>
            </div>
          </div>

          <ExpenseFilter />

          {status === 'loading' ? <div className="rounded-md border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-600">Cargando gastos...</div> : null}

          {status === 'error' ? (
            <div className="rounded-md border border-rose-200 bg-rose-50 px-4 py-4 text-sm text-rose-700">
              Ha ocurrido un error al cargar los gastos.
            </div>
          ) : null}

          {status === 'success' && items.length === 0 ? (
            <div className="rounded-md border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-600">Todavia no hay gastos registrados.</div>
          ) : null}

          {status === 'success' && items.length > 0 ? <ExpensesTable items={items} /> : null}
        </section>
      </div>
    </main>
  )
}
