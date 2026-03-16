import { Test, TestingModule } from '@nestjs/testing';
import { ListExpensesUseCase } from './list-expenses.usecase';

describe('ListExpensesUseCase', () => {
  let useCase: ListExpensesUseCase;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ListExpensesUseCase],
    }).compile();

    useCase = module.get<ListExpensesUseCase>(ListExpensesUseCase);
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });
});
