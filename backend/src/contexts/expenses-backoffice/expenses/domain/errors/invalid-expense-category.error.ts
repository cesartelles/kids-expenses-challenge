export class InvalidExpenseCategoryError extends Error {
  constructor() {
    super('Expense category cannot be empty.');
    this.name = 'InvalidExpenseCategoryError';
  }
}
