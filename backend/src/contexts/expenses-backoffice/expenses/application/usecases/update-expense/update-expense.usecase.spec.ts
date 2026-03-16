import { Test, TestingModule } from '@nestjs/testing';
import { UpdateExpenseUseCase } from './update-expense.usecase';

describe('UpdateExpenseUseCase', () => {
  let useCase: UpdateExpenseUseCase;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UpdateExpenseUseCase],
    }).compile();

    useCase = module.get<UpdateExpenseUseCase>(UpdateExpenseUseCase);
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });
});
