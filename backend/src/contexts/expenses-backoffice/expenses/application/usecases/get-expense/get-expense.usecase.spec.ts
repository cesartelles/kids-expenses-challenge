import { Test, TestingModule } from '@nestjs/testing';
import { GetExpenseUseCase } from './get-expense.usecase';

describe('GetExpenseUseCase', () => {
  let useCase: GetExpenseUseCase;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GetExpenseUseCase],
    }).compile();

    useCase = module.get<GetExpenseUseCase>(GetExpenseUseCase);
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });
});
