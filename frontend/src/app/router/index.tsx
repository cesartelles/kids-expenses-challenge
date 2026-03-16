import { Navigate, createBrowserRouter } from 'react-router-dom'
import { ExpenseCreatePage } from '../../features/expenses/pages/ExpenseCreatePage'
import { ExpenseEditPage } from '../../features/expenses/pages/ExpenseEditPage'
import { ExpensesListPage } from '../../features/expenses/pages/ExpensesListPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/expenses" replace />,
  },
  {
    path: '/expenses',
    element: <ExpensesListPage />,
  },
  {
    path: '/expenses/new',
    element: <ExpenseCreatePage />,
  },
  {
    path: '/expenses/:id/edit',
    element: <ExpenseEditPage />,
  },
])
