import { Inject, Injectable } from '@nestjs/common';
import { EXPENSE_REPOSITORY } from '@core/di/tokens';
import { ExpenseNotFoundError } from '../../errors/expense-not-found.error';
import {
  toExpenseOutput,
  type ExpenseOutput,
} from '../../shared/expense.output';
import type { ExpenseRepository } from '../../../domain/repositories/expense.repository';

export interface GetExpenseUseCaseInput {
  id: string;
}

export type GetExpenseUseCaseOutput = ExpenseOutput;

@Injectable()
export class GetExpenseUseCase {
  constructor(
    @Inject(EXPENSE_REPOSITORY)
    private readonly expenseRepository: ExpenseRepository,
  ) {}

  execute(input: GetExpenseUseCaseInput): GetExpenseUseCaseOutput {
    const expense = this.expenseRepository.findById(input.id);

    if (!expense) {
      throw new ExpenseNotFoundError(input.id);
    }

    return toExpenseOutput(expense);
  }
}
