import { Injectable } from '@nestjs/common';
import {
  Expense,
  ExpenseEditableProps,
} from '../../../domain/entities/expense.entity';
import { ExpenseRepository } from '../../../domain/repositories/expense.repository';

@Injectable()
export class InMemoryExpenseRepository implements ExpenseRepository {
  private readonly expenses = new Map<string, Expense>(
    this.buildSeedExpenses().map((expense) => [expense.id, expense]),
  );

  private nextId = 11;

  findAll(): Expense[] {
    return Array.from(this.expenses.values());
  }

  findById(id: string): Expense | null {
    return this.expenses.get(id) ?? null;
  }

  create(expense: ExpenseEditableProps): Expense {
    const now = new Date().toISOString();
    const createdExpense = Expense.createNew(expense, String(this.nextId), now);

    this.expenses.set(createdExpense.id, createdExpense);
    this.nextId += 1;

    return createdExpense;
  }

  update(id: string, expense: ExpenseEditableProps): Expense | null {
    const currentExpense = this.findById(id);

    if (!currentExpense) {
      return null;
    }

    const updatedExpense = currentExpense.update(
      expense,
      new Date().toISOString(),
    );
    this.expenses.set(id, updatedExpense);

    return updatedExpense;
  }

  private buildSeedExpenses(): Expense[] {
    return [
      Expense.reconstitute({
        id: '1',
        title: 'Supermercado semanal',
        amount: 54.8,
        category: 'food',
        date: '2026-03-01',
        notes: 'Compra principal de la semana para casa.',
        createdAt: '2026-03-01T09:15:00.000Z',
        updatedAt: '2026-03-01T09:15:00.000Z',
      }),
      Expense.reconstitute({
        id: '2',
        title: 'Autobus al cole',
        amount: 12.5,
        category: 'transport',
        date: '2026-03-02',
        notes: 'Recarga de tarjeta de autobus.',
        createdAt: '2026-03-02T07:40:00.000Z',
        updatedAt: '2026-03-02T07:40:00.000Z',
      }),
      Expense.reconstitute({
        id: '3',
        title: 'Libros del cole',
        amount: 34.99,
        category: 'education',
        date: '2026-03-03',
        notes: 'Material de lectura para la clase.',
        createdAt: '2026-03-03T12:10:00.000Z',
        updatedAt: '2026-03-03T12:10:00.000Z',
      }),
      Expense.reconstitute({
        id: '4',
        title: 'Cine del viernes',
        amount: 18,
        category: 'entertainment',
        date: '2026-03-04',
        notes: 'Entradas del cine del viernes.',
        createdAt: '2026-03-04T19:30:00.000Z',
        updatedAt: '2026-03-04T19:30:00.000Z',
      }),
      Expense.reconstitute({
        id: '5',
        title: 'Farmacia',
        amount: 16.25,
        category: 'health',
        date: '2026-03-05',
        notes: 'Medicinas y termometro.',
        createdAt: '2026-03-05T18:45:00.000Z',
        updatedAt: '2026-03-05T18:45:00.000Z',
      }),
      Expense.reconstitute({
        id: '6',
        title: 'Cumpleanos de Sofia',
        amount: 27.5,
        category: 'entertainment',
        date: '2026-03-06',
        notes: 'Regalo y merienda del cumpleanos.',
        createdAt: '2026-03-06T16:20:00.000Z',
        updatedAt: '2026-03-06T16:20:00.000Z',
      }),
      Expense.reconstitute({
        id: '7',
        title: 'Fruta y verdura',
        amount: 21.3,
        category: 'food',
        date: '2026-03-07',
        notes: 'Compra fresca del mercado local.',
        createdAt: '2026-03-07T10:05:00.000Z',
        updatedAt: '2026-03-07T10:05:00.000Z',
      }),
      Expense.reconstitute({
        id: '8',
        title: 'Actividad extraescolar',
        amount: 45,
        category: 'education',
        date: '2026-03-08',
        notes: 'Mensualidad de actividad extraescolar.',
        createdAt: '2026-03-08T14:00:00.000Z',
        updatedAt: '2026-03-08T14:00:00.000Z',
      }),
      Expense.reconstitute({
        id: '9',
        title: 'Gasolina',
        amount: 39.7,
        category: 'transport',
        date: '2026-03-09',
        notes: 'Repostaje para trayectos de la semana.',
        createdAt: '2026-03-09T08:35:00.000Z',
        updatedAt: '2026-03-09T08:35:00.000Z',
      }),
      Expense.reconstitute({
        id: '10',
        title: 'Merienda del parque',
        amount: 9.95,
        category: 'food',
        date: '2026-03-10',
        notes: 'Bebidas y snack para la tarde.',
        createdAt: '2026-03-10T17:50:00.000Z',
        updatedAt: '2026-03-10T17:50:00.000Z',
      }),
    ];
  }
}
