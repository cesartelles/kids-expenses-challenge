import { InvalidExpenseAmountError } from '../errors/invalid-expense-amount.error';
import { InvalidExpenseCategoryError } from '../errors/invalid-expense-category.error';
import { InvalidExpenseDateError } from '../errors/invalid-expense-date.error';
import { InvalidExpenseTitleError } from '../errors/invalid-expense-title.error';

export interface ExpenseProps {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExpenseEditableProps {
  title: string;
  amount: number;
  category: string;
  date: string;
  notes?: string;
}

export type NewExpenseProps = ExpenseEditableProps;

export class Expense {
  readonly id: string;
  readonly title: string;
  readonly amount: number;
  readonly category: string;
  readonly date: string;
  readonly notes: string;
  readonly createdAt: string;
  readonly updatedAt: string;

  private constructor(props: ExpenseProps) {
    this.id = props.id;
    this.title = props.title;
    this.amount = props.amount;
    this.category = props.category;
    this.date = props.date;
    this.notes = props.notes;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }

  static reconstitute(props: ExpenseProps): Expense {
    Expense.validate(props.title, props.amount, props.category, props.date);

    return new Expense(props);
  }

  static createNew(props: NewExpenseProps, id: string, now: string): Expense {
    Expense.validate(props.title, props.amount, props.category, props.date);

    return new Expense({
      id,
      title: props.title.trim(),
      amount: props.amount,
      category: props.category.trim(),
      date: props.date.trim(),
      notes: props.notes?.trim() ?? '',
      createdAt: now,
      updatedAt: now,
    });
  }

  update(editableProps: ExpenseEditableProps, updatedAt: string): Expense {
    Expense.validate(
      editableProps.title,
      editableProps.amount,
      editableProps.category,
      editableProps.date,
    );

    return new Expense({
      id: this.id,
      title: editableProps.title.trim(),
      amount: editableProps.amount,
      category: editableProps.category.trim(),
      date: editableProps.date.trim(),
      notes: editableProps.notes?.trim() ?? this.notes,
      createdAt: this.createdAt,
      updatedAt,
    });
  }

  private static validate(
    title: string,
    amount: number,
    category: string,
    date: string,
  ): void {
    if (!title?.trim()) {
      throw new InvalidExpenseTitleError();
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      throw new InvalidExpenseAmountError();
    }

    if (!category?.trim()) {
      throw new InvalidExpenseCategoryError();
    }

    if (!date?.trim()) {
      throw new InvalidExpenseDateError();
    }
  }
}
