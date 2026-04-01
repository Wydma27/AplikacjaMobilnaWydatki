import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { loadData, saveData, CATEGORIES, authenticateUser, registerUser } from '../utils/storage';
import { startOfMonth, endOfMonth, isWithinInterval, startOfYear, getMonth, getYear } from 'date-fns';
import { v4 as uuidv4 } from 'uuid';

const BudgetContext = createContext();

export const useBudget = () => useContext(BudgetContext);

export const BudgetProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    return localStorage.getItem('home_budget_current_user') || null;
  });
  
  const [data, setData] = useState(() => {
    return currentUser ? loadData(currentUser) : { 
      transactions: [], 
      budgetLimits: {}, 
      goals: [],
      settings: { currency: 'PLN', notificationsEnabled: true } 
    };
  });
  
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('app_theme') || 'dark';
  });

  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('app_theme', theme);
  }, [theme]);

  useEffect(() => {
    if (currentUser) {
      saveData(currentUser, data);
    }
  }, [data, currentUser]);

  const login = (username, password) => {
    const res = authenticateUser(username, password);
    if (res.success) {
      localStorage.setItem('home_budget_current_user', username);
      setCurrentUser(username);
      setData(loadData(username));
    }
    return res;
  };

  const register = (username, password) => {
    const res = registerUser(username, password);
    if (res.success) {
      localStorage.setItem('home_budget_current_user', username);
      setCurrentUser(username);
      setData(loadData(username));
    }
    return res;
  };

  const logout = () => {
    localStorage.removeItem('home_budget_current_user');
    setCurrentUser(null);
    setData({ transactions: [], budgetLimits: {} });
  };

  const addTransaction = (amount, categoryId, title, date, type) => {
    const newTx = {
      id: uuidv4(),
      amount: parseFloat(amount),
      categoryId,
      title,
      date: new Date(date).toISOString(),
      type
    };
    
    setData(prev => ({
      ...prev,
      transactions: [newTx, ...prev.transactions].sort((a, b) => new Date(b.date) - new Date(a.date))
    }));
  };

  const deleteTransaction = (id) => {
    setData(prev => ({
      ...prev,
      transactions: prev.transactions.filter(t => t.id !== id)
    }));
  };

  const addGoal = (name, targetAmount, color) => {
    setData(prev => ({
      ...prev,
      goals: [...(prev.goals || []), {
        id: uuidv4(),
        name,
        targetAmount: parseFloat(targetAmount),
        savedAmount: 0,
        color: color || '#f472b6'
      }]
    }));
  };

  const addAmountToGoal = (goalId, amount) => {
    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) return;

    setData(prev => ({
      ...prev,
      goals: (prev.goals || []).map(g => 
        g.id === goalId ? { ...g, savedAmount: g.savedAmount + numAmount } : g
      )
    }));

    addTransaction(numAmount, 'cat-savings', 'Wpłata na cel', new Date(), 'expense');
  };

  const deleteGoal = (goalId) => {
    setData(prev => ({
      ...prev,
      goals: (prev.goals || []).filter(g => g.id !== goalId)
    }));
  };

  const updateBudgetLimit = (categoryId, amount) => {
    setData(prev => ({
      ...prev,
      budgetLimits: {
        ...prev.budgetLimits,
        [categoryId]: parseFloat(amount)
      }
    }));
  };
  
  const updateSettings = (newSettings) => {
    setData(prev => ({
      ...prev,
      settings: {
        ...(prev.settings || { currency: 'PLN' }),
        ...newSettings
      }
    }));
  };

  const nextMonth = () => {
    const next = new Date(selectedDate);
    next.setMonth(next.getMonth() + 1);
    setSelectedDate(next);
  };

  const prevMonth = () => {
    const prev = new Date(selectedDate);
    prev.setMonth(prev.getMonth() - 1);
    setSelectedDate(prev);
  };

  // Filter calculations based on selectedDate
  const monthStart = startOfMonth(selectedDate);
  const monthEnd = endOfMonth(selectedDate);
  
  const currentMonthTransactions = useMemo(() => {
    if (!data.transactions) return [];
    return data.transactions.filter(t => {
      const txDate = new Date(t.date);
      return txDate >= monthStart && txDate <= monthEnd;
    });
  }, [data.transactions, monthStart, monthEnd]);

  const stats = useMemo(() => {
    let income = 0;
    let expense = 0;
    let totalBalance = 0;
    const categoryTotals = {};
    
    if (data.transactions) {
      data.transactions.forEach(t => {
        if (t.type === 'income') {
           totalBalance += t.amount;
        } else {
           totalBalance -= t.amount;
        }
      });
    }

    currentMonthTransactions.forEach(t => {
      if (t.type === 'income') {
        income += t.amount;
      } else {
        expense += t.amount;
        categoryTotals[t.categoryId] = (categoryTotals[t.categoryId] || 0) + t.amount;
      }
    });

    return { income, expense, balance: income - expense, totalBalance, categoryTotals };
  }, [currentMonthTransactions, data.transactions]);

  const value = {
    currentUser,
    login,
    register,
    logout,
    transactions: data.transactions || [],
    budgetLimits: data.budgetLimits || {},
    goals: data.goals || [],
    categories: CATEGORIES,
    selectedDate,
    currentMonthTransactions,
    stats,
    addTransaction,
    deleteTransaction,
    addGoal,
    addAmountToGoal,
    deleteGoal,
    updateBudgetLimit,
    updateSettings,
    settings: data.settings || { currency: 'PLN', notificationsEnabled: true },
    nextMonth,
    prevMonth,
    setSelectedDate,
    theme,
    toggleTheme: () => setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  };

  return (
    <BudgetContext.Provider value={value}>
      {children}
    </BudgetContext.Provider>
  );
};
