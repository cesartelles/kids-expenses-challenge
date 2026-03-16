import { z } from 'zod'

export const expenseFormSchema = z.object({
  title: z.string().trim().min(1, 'El titulo es obligatorio'),
  amount: z.number().positive('El importe debe ser mayor que 0'),
  category: z.string().trim().min(1, 'La categoria es obligatoria'),
  expenseDate: z.string().trim().min(1, 'La fecha del gasto es obligatoria'),
  notes: z.string().max(250, 'Las notas pueden tener hasta 250 caracteres'),
})
