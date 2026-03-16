import { createContext, useEffect, useState, type ReactNode } from "react";
import type {
  ExpensesListContextValue,
  ExpensesListState,
} from "../model/expense.types";
import { getExpenses } from "../services/expenses.service";

const initialState: ExpensesListState = {
  status: "idle",
  items: [],
  filters: {
    category: "",
  },
};

export const ExpensesListContext =
  createContext<ExpensesListContextValue | null>(null);

type ExpensesListProviderProps = {
  children: ReactNode;
};

export function ExpensesListProvider({ children }: ExpensesListProviderProps) {
  const [state, setState] = useState<ExpensesListState>(initialState);

  const loadExpenses = async () => {
    setState((current) => ({
      ...current,
      status: "loading",
    }));

    try {
      const items = await getExpenses();

      setState((current) => ({
        ...current,
        status: "success",
        items,
      }));
    } catch {
      setState((current) => ({
        ...current,
        status: "error",
      }));
    }
  };

  const applyFilters = (category: string) => {
    void category;
    /*
    1) actualizar estado
    2) invocar  -> loadExpenses( category )
    */
  };

  useEffect(() => {
    void loadExpenses();
  }, []);

  const value: ExpensesListContextValue = {
    status: state.status,
    items: state.items,
    filters: state.filters,
    loadExpenses,
    applyFilters,
  };

  return (
    <ExpensesListContext.Provider value={value}>
      {children}
    </ExpensesListContext.Provider>
  );
}
