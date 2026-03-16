import { Inject, Injectable } from '@nestjs/common';
import { EXPENSE_REPOSITORY } from '@core/di/tokens';
import { ExpenseEditableProps } from '../../../domain/entities/expense.entity';
import type { ExpenseRepository } from '../../../domain/repositories/expense.repository';
import {
  toExpenseOutput,
  type ExpenseOutput,
} from '../../shared/expense.output';

export type CreateExpenseUseCaseInput = ExpenseEditableProps;
export type CreateExpenseUseCaseOutput = ExpenseOutput;

@Injectable()
export class CreateExpenseUseCase {
  constructor(
    @Inject(EXPENSE_REPOSITORY)
    private readonly expenseRepository: ExpenseRepository,
  ) {}

  execute(input: CreateExpenseUseCaseInput): CreateExpenseUseCaseOutput {
    return toExpenseOutput(this.expenseRepository.create(input));
  }
}
