import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { loadData, saveData, CATEGORIES, authenticateUser, registerUser, changeUserPassword, wipeUserData } from '../utils/storage';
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
      subscriptions: [],
      settings: { currency: 'PLN', notificationsEnabled: true, roundUpsEnabled: false, roundUpGoalId: null } 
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

  // Automatyczny procesor subskrypcji na start aplikacji / po logowaniu
  useEffect(() => {
    if (!currentUser) return;

    setData(prev => {
      const subs = prev.subscriptions || [];
      if (subs.length === 0) return prev;

      let updated = false;
      let newTransactions = [...(prev.transactions || [])];
      let newSubscriptions = [...subs];
      
      const today = new Date();
      const currentYearMonth = `${today.getFullYear()}-${today.getMonth()}`;

      for (let i = 0; i < newSubscriptions.length; i++) {
        const sub = newSubscriptions[i];
        const subDay = parseInt(sub.dayOfMonth);

        // Jeśli dzisiaj jest lub minął dzień pobrania i jeszcze nie pobrano w tym miesiącu
        if (today.getDate() >= subDay && sub.lastProcessedMonth !== currentYearMonth) {
          const processedDate = new Date(today.getFullYear(), today.getMonth(), subDay);
          processedDate.setHours(8, 0, 0, 0); // symulacja porannej transakcji
          
          const newTx = {
            id: uuidv4(),
            amount: parseFloat(sub.amount),
            categoryId: sub.categoryId,
            title: `${sub.name} (Subskrypcja)`,
            date: processedDate.toISOString(),
            type: 'expense'
          };
          
          newTransactions.push(newTx);
          newSubscriptions[i] = { ...sub, lastProcessedMonth: currentYearMonth };
          updated = true;
        }
      }

      if (updated) {
        newTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));
        return {
          ...prev,
          transactions: newTransactions,
          subscriptions: newSubscriptions
        };
      }
      return prev;
    });
  }, [currentUser]); // Uruchamiane jednorazowo po załadowaniu kontekstu/zalogowaniu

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
    setData({ transactions: [], budgetLimits: {}, goals: [], subscriptions: [] });
  };

  const changePassword = (oldPassword, newPassword) => {
    return changeUserPassword(currentUser, oldPassword, newPassword);
  };

  const wipeData = () => {
    wipeUserData(currentUser);
    setData({
      transactions: [],
      budgetLimits: {},
      goals: [],
      subscriptions: [],
      settings: { currency: 'PLN', notificationsEnabled: true, roundUpsEnabled: false, roundUpGoalId: null }
    });
  };

  const addTransaction = (amount, categoryId, title, date, type) => {
    const numAmount = parseFloat(amount);
    const newTx = {
      id: uuidv4(),
      amount: numAmount,
      categoryId,
      title,
      date: new Date(date).toISOString(),
      type
    };
    
    setData(prev => {
      let updatedTransactions = [newTx, ...(prev.transactions || [])];
      let updatedGoals = prev.goals || [];

      // Round-ups logic
      if (type === 'expense' && prev.settings?.roundUpsEnabled && prev.settings?.roundUpGoalId) {
        const ceilAmount = Math.ceil(numAmount);
        const diff = parseFloat((ceilAmount - numAmount).toFixed(2));

        if (diff > 0) {
          const roundUpTx = {
            id: uuidv4(),
            amount: diff,
            categoryId: 'cat-savings',
            title: `Resztówka z: ${title}`,
            date: new Date(date).toISOString(),
            type: 'expense'
          };
          updatedTransactions.push(roundUpTx);

          updatedGoals = updatedGoals.map(g => 
            g.id === prev.settings.roundUpGoalId 
              ? { ...g, savedAmount: g.savedAmount + diff } 
              : g
          );
        }
      }

      return {
        ...prev,
        transactions: updatedTransactions.sort((a, b) => new Date(b.date) - new Date(a.date)),
        goals: updatedGoals
      };
    });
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
    setData(prev => {
      const goalToRemove = (prev.goals || []).find(g => g.id === goalId);
      let updatedTransactions = prev.transactions || [];
      
      // Jeśli w skarbonce były pieniądze, wracają na saldo jako przychód (Income)
      if (goalToRemove && goalToRemove.savedAmount > 0) {
        const refundTx = {
          id: uuidv4(),
          amount: parseFloat(goalToRemove.savedAmount.toFixed(2)),
          categoryId: 'cat-savings',
          title: `Rozbito skarbonkę: ${goalToRemove.name}`,
          date: new Date().toISOString(),
          type: 'income'
        };
        updatedTransactions = [refundTx, ...updatedTransactions].sort((a, b) => new Date(b.date) - new Date(a.date));
      }

      // Jeśli resztówki kierowały do tej skarbonki, czyścimy to ustawienie
      let newSettings = prev.settings;
      if (newSettings?.roundUpGoalId === goalId) {
        newSettings = { ...newSettings, roundUpGoalId: null };
      }

      return {
        ...prev,
        transactions: updatedTransactions,
        goals: (prev.goals || []).filter(g => g.id !== goalId),
        settings: newSettings || prev.settings
      };
    });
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

  const addSubscription = (name, amount, categoryId, dayOfMonth) => {
    setData(prev => {
      const today = new Date();
      const currentYearMonth = `${today.getFullYear()}-${today.getMonth()}`;
      const subDay = parseInt(dayOfMonth);
      let newTransactions = prev.transactions || [];
      
      const newSub = {
        id: uuidv4(),
        name,
        amount: parseFloat(amount),
        categoryId,
        dayOfMonth: subDay,
        lastProcessedMonth: null
      };

      // Jeśli dzień subskrypcji w tym miesiącu to dzisiaj lub już minął – pobierz opłatę od razu!
      if (today.getDate() >= subDay) {
        const processedDate = new Date(today.getFullYear(), today.getMonth(), subDay);
        processedDate.setHours(8, 0, 0, 0);
        
        const newTx = {
          id: uuidv4(),
          amount: parseFloat(amount),
          categoryId,
          title: `${name} (Subskrypcja)`,
          date: processedDate.toISOString(),
          type: 'expense'
        };
        newTransactions = [newTx, ...newTransactions].sort((a, b) => new Date(b.date) - new Date(a.date));
        newSub.lastProcessedMonth = currentYearMonth;
      }

      return {
        ...prev,
        transactions: newTransactions,
        subscriptions: [...(prev.subscriptions || []), newSub]
      };
    });
  };

  const deleteSubscription = (subId) => {
    setData(prev => ({
      ...prev,
      subscriptions: (prev.subscriptions || []).filter(s => s.id !== subId)
    }));
  };

  const nextMonth = () => {
    setSelectedDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const prevMonth = () => {
    setSelectedDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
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
        const txDate = new Date(t.date);
        // Zliczamy saldo tylko do końca aktualnie wybranego miesiąca
        if (txDate <= monthEnd) {
          if (t.type === 'income') {
             totalBalance += t.amount;
          } else {
             totalBalance -= t.amount;
          }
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
  }, [currentMonthTransactions, data.transactions, monthEnd]);

  const value = {
    currentUser,
    login,
    register,
    logout,
    changePassword,
    wipeData,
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
    addSubscription,
    deleteSubscription,
    subscriptions: data.subscriptions || [],
    settings: data.settings || { currency: 'PLN', notificationsEnabled: true, roundUpsEnabled: false, roundUpGoalId: null },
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
