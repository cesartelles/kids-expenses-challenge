import { Module } from '@nestjs/common';
import { ExpensesBackofficeModule } from '@context/expenses-backoffice/expenses/expenses.module';
import { ExpensesController } from './expenses/expenses.controller';

@Module({
  imports: [ExpensesBackofficeModule],
  controllers: [ExpensesController],
})
export class ExpensesBackofficeHttpModule {}
