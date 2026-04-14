import {create} from 'zustand';

interface Expense {
    id: string;
    amount: number;
    title: string;
    date: Date;
}

interface ExpenseState {
    expenses: Expense[];
    addExpense: (title: string, amount: number) => void;
    removeExpense: (id: string) => void;
    getTotalExpenses: () => number;

}

export const useStore = create<ExpenseState>((set, get) => ({
    expenses: [],

    addExpense: (title, amount ) => {
        const newExpense: Expense = {
            id: Math.random().toString(),
            amount,
            title,
            date: new Date(),
        };
        set((state) => ({ expenses: [...state.expenses, newExpense] }));
    },
    removeExpense: (id) => {
        set((state) => ({ expenses: state.expenses.filter((expense) => expense.id !== id) }));
    },
    getTotalExpenses: () => {
        const { expenses } = get();
        return expenses.reduce((total, expense) => total + expense.amount, 0);
    }
}));