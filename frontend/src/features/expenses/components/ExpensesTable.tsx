import { Link } from 'react-router-dom'
import type { Expense } from '../model/expense.types'

type ExpensesTableProps = {
  items: Expense[]
}

const thClass = 'border-b border-slate-200 px-4 py-3 font-medium text-slate-900'
const tdClass = 'border-b border-slate-100 px-4 py-3 text-slate-600'

export function ExpensesTable({ items }: ExpensesTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="table-auto min-w-full text-left text-sm text-slate-700">
        <thead>
          <tr>
            <th className={thClass}>Titulo</th>
            <th className={thClass}>Importe</th>
            <th className={thClass}>Categoria</th>
            <th className={thClass}>Fecha</th>
            <th className={thClass}>Notas</th>
            <th className={`${thClass} text-right`}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {items.map((expense) => (
            <tr key={expense.id}>
              <td className={`${tdClass} font-medium text-slate-700`}>{expense.title}</td>
              <td className={tdClass}>${expense.amount.toFixed(2)}</td>
              <td className={tdClass}>{expense.category}</td>
              <td className={tdClass}>{expense.expenseDate || '-'}</td>
              <td className={tdClass}>{expense.notes || '-'}</td>
              <td className={`${tdClass} text-right`}>
                <Link className="font-medium text-slate-900 underline-offset-2 hover:underline" to={`/expenses/${expense.id}/edit`}>
                  Editar
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
