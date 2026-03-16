import { Module } from '@nestjs/common';
import { EXPENSE_REPOSITORY } from '@core/di/tokens';
import { CreateExpenseUseCase } from './application/usecases/create-expense/create-expense.usecase';
import { GetExpenseUseCase } from './application/usecases/get-expense/get-expense.usecase';
import { ListExpensesUseCase } from './application/usecases/list-expenses/list-expenses.usecase';
import { UpdateExpenseUseCase } from './application/usecases/update-expense/update-expense.usecase';
import { InMemoryExpenseRepository } from './infrastructure/persistence/memory/in-memory-expense.repository';

@Module({
  providers: [
    CreateExpenseUseCase,
    ListExpensesUseCase,
    GetExpenseUseCase,
    UpdateExpenseUseCase,
    InMemoryExpenseRepository,
    {
      provide: EXPENSE_REPOSITORY,
      useExisting: InMemoryExpenseRepository,
    },
  ],
  exports: [
    CreateExpenseUseCase,
    ListExpensesUseCase,
    GetExpenseUseCase,
    UpdateExpenseUseCase,
  ],
})
export class ExpensesBackofficeModule {}
