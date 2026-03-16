import { Test, TestingModule } from '@nestjs/testing';
import { CreateExpenseUseCase } from './create-expense.usecase';

describe('CreateExpenseUseCase', () => {
  let useCase: CreateExpenseUseCase;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CreateExpenseUseCase],
    }).compile();

    useCase = module.get<CreateExpenseUseCase>(CreateExpenseUseCase);
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });
});
