import { Inject, Injectable } from '@nestjs/common';
import { EXPENSE_REPOSITORY } from '@core/di/tokens';
import type { ExpenseRepository } from '../../../domain/repositories/expense.repository';
import {
  toExpenseOutput,
  type ExpenseOutput,
} from '../../shared/expense.output';

export interface ListExpensesUseCaseOutput {
  items: ExpenseOutput[];
}

@Injectable()
export class ListExpensesUseCase {
  constructor(
    @Inject(EXPENSE_REPOSITORY)
    private readonly expenseRepository: ExpenseRepository,
  ) {}

  execute(): ListExpensesUseCaseOutput {
    return {
      items: this.expenseRepository
        .findAll()
        .map((expense) => toExpenseOutput(expense)),
    };
  }
}
