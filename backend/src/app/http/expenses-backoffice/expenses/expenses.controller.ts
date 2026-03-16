import {
  BadRequestException,
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import {
  CreateExpenseUseCase,
  type CreateExpenseUseCaseInput,
} from '@context/expenses-backoffice/expenses/application/usecases/create-expense/create-expense.usecase';
import { ExpenseNotFoundError } from '@context/expenses-backoffice/expenses/application/errors/expense-not-found.error';
import { InvalidExpenseAmountError } from '@context/expenses-backoffice/expenses/domain/errors/invalid-expense-amount.error';
import { InvalidExpenseCategoryError } from '@context/expenses-backoffice/expenses/domain/errors/invalid-expense-category.error';
import { InvalidExpenseDateError } from '@context/expenses-backoffice/expenses/domain/errors/invalid-expense-date.error';
import { InvalidExpenseTitleError } from '@context/expenses-backoffice/expenses/domain/errors/invalid-expense-title.error';
import {
  GetExpenseUseCase,
  type GetExpenseUseCaseInput,
} from '@context/expenses-backoffice/expenses/application/usecases/get-expense/get-expense.usecase';
import {
  ListExpensesUseCase,
  type ListExpensesUseCaseOutput,
} from '@context/expenses-backoffice/expenses/application/usecases/list-expenses/list-expenses.usecase';
import {
  UpdateExpenseUseCase,
  type UpdateExpenseUseCaseInput,
} from '@context/expenses-backoffice/expenses/application/usecases/update-expense/update-expense.usecase';
import { CreateExpenseDto } from './dto/create-expense.dto';
import type { ExpenseResponseDto } from './dto/expense.response.dto';
import { ExpenseParamsDto } from './dto/expense.params.dto';
import type { ListExpensesResponseDto } from './dto/list-expenses.response.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';

@Controller('expenses')
export class ExpensesController {
  constructor(
    private readonly createExpenseUseCase: CreateExpenseUseCase,
    private readonly listExpensesUseCase: ListExpensesUseCase,
    private readonly getExpenseUseCase: GetExpenseUseCase,
    private readonly updateExpenseUseCase: UpdateExpenseUseCase,
  ) {}

  @Post()
  create(@Body() dto: CreateExpenseDto): ExpenseResponseDto {
    const input: CreateExpenseUseCaseInput = {
      title: dto.title,
      amount: dto.amount,
      category: dto.category,
      date: dto.date,
      notes: dto.notes,
    };

    try {
      return this.toExpenseResponse(this.createExpenseUseCase.execute(input));
    } catch (error) {
      this.rethrowHttpError(error);
      throw error;
    }
  }

  @Get()
  list(): ListExpensesResponseDto {
    const output = this.listExpensesUseCase.execute();

    return {
      items: output.items.map((expense) => this.toExpenseResponse(expense)),
    };
  }

  @Get(':id')
  getById(@Param() params: ExpenseParamsDto): ExpenseResponseDto {
    const input: GetExpenseUseCaseInput = {
      id: params.id,
    };

    try {
      return this.toExpenseResponse(this.getExpenseUseCase.execute(input));
    } catch (error) {
      this.rethrowHttpError(error);
      throw error;
    }
  }

  @Put(':id')
  update(
    @Param() params: ExpenseParamsDto,
    @Body() dto: UpdateExpenseDto,
  ): ExpenseResponseDto {
    const input: UpdateExpenseUseCaseInput = {
      id: params.id,
      title: dto.title,
      amount: dto.amount,
      category: dto.category,
      date: dto.date,
      notes: dto.notes,
    };

    try {
      return this.toExpenseResponse(this.updateExpenseUseCase.execute(input));
    } catch (error) {
      this.rethrowHttpError(error);
      throw error;
    }
  }

  private toExpenseResponse(
    expense: ListExpensesUseCaseOutput['items'][number],
  ): ExpenseResponseDto {
    return {
      id: expense.id,
      title: expense.title,
      amount: expense.amount,
      category: expense.category,
      date: expense.date,
      notes: expense.notes,
      createdAt: expense.createdAt,
      updatedAt: expense.updatedAt,
    };
  }

  private rethrowHttpError(error: unknown): void {
    if (error instanceof ExpenseNotFoundError) {
      throw new NotFoundException(error.message);
    }

    if (
      error instanceof InvalidExpenseTitleError ||
      error instanceof InvalidExpenseAmountError ||
      error instanceof InvalidExpenseCategoryError ||
      error instanceof InvalidExpenseDateError
    ) {
      throw new BadRequestException({
        message: 'Domain validation failed.',
        errors: [
          {
            field: this.resolveDomainErrorField(error),
            message: error.message,
          },
        ],
      });
    }

    throw error;
  }

  private resolveDomainErrorField(error: unknown): string {
    if (error instanceof InvalidExpenseTitleError) {
      return 'title';
    }

    if (error instanceof InvalidExpenseAmountError) {
      return 'amount';
    }

    if (error instanceof InvalidExpenseCategoryError) {
      return 'category';
    }

    if (error instanceof InvalidExpenseDateError) {
      return 'date';
    }

    return 'unknown';
  }
}
