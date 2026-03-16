import { Inject, Injectable } from '@nestjs/common';
import { EXPENSE_REPOSITORY } from '@core/di/tokens';
import { ExpenseEditableProps } from '../../../domain/entities/expense.entity';
import type { ExpenseRepository } from '../../../domain/repositories/expense.repository';
import { ExpenseNotFoundError } from '../../errors/expense-not-found.error';
import {
  toExpenseOutput,
  type ExpenseOutput,
} from '../../shared/expense.output';

export interface UpdateExpenseUseCaseInput extends ExpenseEditableProps {
  id: string;
}

export type UpdateExpenseUseCaseOutput = ExpenseOutput;

@Injectable()
export class UpdateExpenseUseCase {
  constructor(
    @Inject(EXPENSE_REPOSITORY)
    private readonly expenseRepository: ExpenseRepository,
  ) {}

  execute(input: UpdateExpenseUseCaseInput): UpdateExpenseUseCaseOutput {
    const updatedExpense = this.expenseRepository.update(input.id, {
      title: input.title,
      amount: input.amount,
      category: input.category,
      date: input.date,
      notes: input.notes,
    });

    if (!updatedExpense) {
      throw new ExpenseNotFoundError(input.id);
    }

    return toExpenseOutput(updatedExpense);
  }
}
