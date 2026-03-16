export class InvalidExpenseDateError extends Error {
  constructor() {
    super('Expense date cannot be empty.');
    this.name = 'InvalidExpenseDateError';
  }
}
