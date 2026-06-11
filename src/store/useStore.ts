import { create } from 'zustand';
import { ExpenseRecord, IncomeRecord } from '@/types';

interface AppState {
  balance: number;
  expenseRecords: ExpenseRecord[];
  incomeRecords: IncomeRecord[];
  addExpense: (record: Omit<ExpenseRecord, 'id' | 'createdAt'>) => void;
  addIncome: (record: Omit<IncomeRecord, 'id' | 'createdAt'>) => void;
  deleteExpense: (id: string) => void;
  deleteIncome: (id: string) => void;
  updateBalance: (newBalance: number) => void;
  loadData: () => void;
}

const STORAGE_KEY = 'expense-tracker-data';

const defaultData = {
  balance: 10000,
  expenseRecords: [] as ExpenseRecord[],
  incomeRecords: [] as IncomeRecord[],
};

export const useStore = create<AppState>((set) => ({
  balance: defaultData.balance,
  expenseRecords: defaultData.expenseRecords,
  incomeRecords: defaultData.incomeRecords,

  addExpense: (record) => {
    const newRecord: ExpenseRecord = {
      ...record,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    
    set((state) => {
      const newBalance = state.balance - record.amount;
      const newRecords = [newRecord, ...state.expenseRecords];
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ 
        balance: newBalance, 
        expenseRecords: newRecords,
        incomeRecords: state.incomeRecords
      }));
      
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('支出记账成功', {
          body: `已支出 ¥${record.amount.toFixed(2)}，余额: ¥${newBalance.toFixed(2)}`,
          icon: '/vite.svg',
        });
      }
      
      return { balance: newBalance, expenseRecords: newRecords };
    });
  },

  addIncome: (record) => {
    const newRecord: IncomeRecord = {
      ...record,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    
    set((state) => {
      const newBalance = state.balance + record.amount;
      const newRecords = [newRecord, ...state.incomeRecords];
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ 
        balance: newBalance, 
        expenseRecords: state.expenseRecords,
        incomeRecords: newRecords
      }));
      
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('进账成功', {
          body: `已进账 ¥${record.amount.toFixed(2)}，余额: ¥${newBalance.toFixed(2)}`,
          icon: '/vite.svg',
        });
      }
      
      return { balance: newBalance, incomeRecords: newRecords };
    });
  },

  deleteExpense: (id) => {
    set((state) => {
      const record = state.expenseRecords.find(r => r.id === id);
      if (!record) return state;
      
      const newBalance = state.balance + record.amount;
      const newRecords = state.expenseRecords.filter(r => r.id !== id);
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ 
        balance: newBalance, 
        expenseRecords: newRecords,
        incomeRecords: state.incomeRecords
      }));
      
      return { balance: newBalance, expenseRecords: newRecords };
    });
  },

  deleteIncome: (id) => {
    set((state) => {
      const record = state.incomeRecords.find(r => r.id === id);
      if (!record) return state;
      
      const newBalance = state.balance - record.amount;
      const newRecords = state.incomeRecords.filter(r => r.id !== id);
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ 
        balance: newBalance, 
        expenseRecords: state.expenseRecords,
        incomeRecords: newRecords
      }));
      
      return { balance: newBalance, incomeRecords: newRecords };
    });
  },

  updateBalance: (newBalance) => {
    set((state) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ 
        balance: newBalance, 
        expenseRecords: state.expenseRecords,
        incomeRecords: state.incomeRecords
      }));
      
      return { balance: newBalance };
    });
  },

  loadData: () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const data = JSON.parse(stored);
        set({ 
          balance: data.balance ?? defaultData.balance, 
          expenseRecords: data.expenseRecords ?? defaultData.expenseRecords,
          incomeRecords: data.incomeRecords ?? defaultData.incomeRecords
        });
      } catch {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
      }
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
    }
  },
}));
