import { useEffect } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { EXPENSE_CATEGORIES, type ExpenseFormValues } from '../model/expense.types'
import { expenseFormSchema } from '../model/expense.schema'

type ExpenseFormProps = {
  defaultValuesFromApi?: Partial<ExpenseFormValues> | null
  onSubmit: (values: ExpenseFormValues) => Promise<void> | void
  submitLabel: string
  submitError?: string | null
}

const emptyValues: ExpenseFormValues = {
  title: '',
  amount: 0,
  category: '',
  expenseDate: '',
  notes: '',
}

export function ExpenseForm({ defaultValuesFromApi, onSubmit, submitLabel, submitError }: ExpenseFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ExpenseFormValues>({
    resolver: zodResolver(expenseFormSchema),
    defaultValues: emptyValues,
  })

  useEffect(() => {
    if (defaultValuesFromApi) {
      reset({
        ...emptyValues,
        ...defaultValuesFromApi,
      })
    }
  }, [defaultValuesFromApi, reset])

  return (
    <form
      className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div>
        <h2 className="text-base font-semibold text-slate-900">Detalle del gasto</h2>
        <p className="mt-1 text-sm text-slate-500">Usa el mismo formulario para crear y editar.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Titulo
          <input
            className="rounded-md border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            disabled={isSubmitting}
            placeholder="Compra mensual"
            {...register('title')}
          />
          {errors.title ? <span className="text-xs text-rose-600">{errors.title.message}</span> : null}
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Importe
          <input
            className="rounded-md border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            disabled={isSubmitting}
            step="0.01"
            type="number"
            {...register('amount', { valueAsNumber: true })}
          />
          {errors.amount ? <span className="text-xs text-rose-600">{errors.amount.message}</span> : null}
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Categoria
          <select
            className="rounded-md border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            disabled={isSubmitting}
            {...register('category')}
          >
            <option value="">Selecciona una categoria</option>
            {EXPENSE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category ? <span className="text-xs text-rose-600">{errors.category.message}</span> : null}
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Fecha del gasto
          <input
            className="rounded-md border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            disabled={isSubmitting}
            type="date"
            {...register('expenseDate')}
          />
          {errors.expenseDate ? <span className="text-xs text-rose-600">{errors.expenseDate.message}</span> : null}
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        Notas
        <textarea
          className="min-h-28 rounded-md border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          disabled={isSubmitting}
          placeholder="Detalles opcionales"
          {...register('notes')}
        />
        {errors.notes ? <span className="text-xs text-rose-600">{errors.notes.message}</span> : null}
      </label>

      {submitError ? (
        <div className="rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{submitError}</div>
      ) : null}

      <div className="flex items-center gap-3">
        <button
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? 'Guardando...' : submitLabel}
        </button>
      </div>
    </form>
  )
}
