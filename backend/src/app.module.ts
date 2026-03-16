import { Module } from '@nestjs/common';
import { ExpensesBackofficeHttpModule } from '@app/http/expenses-backoffice/expenses-backoffice.module';

@Module({
  imports: [ExpensesBackofficeHttpModule],
})
export class AppModule {}
