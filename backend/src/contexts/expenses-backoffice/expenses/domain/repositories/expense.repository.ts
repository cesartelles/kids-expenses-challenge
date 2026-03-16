import { Expense, ExpenseEditableProps } from '../entities/expense.entity';

export interface ExpenseRepository {
  findAll(): Expense[];
  findById(id: string): Expense | null;
  create(expense: ExpenseEditableProps): Expense;
  update(id: string, expense: ExpenseEditableProps): Expense | null;
}
