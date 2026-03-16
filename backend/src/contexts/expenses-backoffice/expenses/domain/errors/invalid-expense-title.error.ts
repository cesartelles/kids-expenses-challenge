export class InvalidExpenseTitleError extends Error {
  constructor() {
    super('Expense title cannot be empty.');
    this.name = 'InvalidExpenseTitleError';
  }
}
