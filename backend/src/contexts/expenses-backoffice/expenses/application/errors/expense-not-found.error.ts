import { ApplicationError } from './application.error';

export class ExpenseNotFoundError extends ApplicationError {
  constructor(id: string) {
    super(`Expense with id ${id} was not found.`);
  }
}
