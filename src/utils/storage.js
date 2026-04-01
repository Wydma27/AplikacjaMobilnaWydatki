import { v4 as uuidv4 } from 'uuid';
import { subDays, subMonths, format } from 'date-fns';

const STORAGE_KEY = 'home_budget_app_data';

export const CATEGORIES = [
  { id: 'cat-housing', name: 'Mieszkanie', icon: 'Home', color: '#6366f1', type: 'expense' },
  { id: 'cat-food', name: 'Jedzenie', icon: 'Utensils', color: '#ec4899', type: 'expense' },
  { id: 'cat-transport', name: 'Transport', icon: 'Car', color: '#14b8a6', type: 'expense' },
  { id: 'cat-entertainment', name: 'Rozrywka', icon: 'Gamepad2', color: '#f59e0b', type: 'expense' },
  { id: 'cat-health', name: 'Zdrowie', icon: 'HeartPulse', color: '#ef4444', type: 'expense' },
  { id: 'cat-clothes', name: 'Ubrania', icon: 'Shirt', color: '#8b5cf6', type: 'expense' },
  { id: 'cat-education', name: 'Edukacja', icon: 'Book', color: '#3b82f6', type: 'expense' },
  { id: 'cat-bills', name: 'Rachunki i opłaty', icon: 'Receipt', color: '#f43f5e', type: 'expense' },
  { id: 'cat-groceries', name: 'Kosmetyki i inne', icon: 'ShoppingCart', color: '#0ea5e9', type: 'expense' },
  { id: 'cat-pets', name: 'Zwierzęta', icon: 'Dog', color: '#d97706', type: 'expense' },
  { id: 'cat-gifts-out', name: 'Prezenty', icon: 'Gift', color: '#db2777', type: 'expense' },
  { id: 'cat-savings', name: 'Oszczędności', icon: 'PiggyBank', color: '#10b981', type: 'expense' },
  { id: 'cat-other-exp', name: 'Inne wydatki', icon: 'Package', color: '#64748b', type: 'expense' },

  { id: 'cat-salary', name: 'Wypłata główna', icon: 'Wallet', color: '#10b981', type: 'income' },
  { id: 'cat-bonus', name: 'Premia', icon: 'Award', color: '#34d399', type: 'income' },
  { id: 'cat-gift-in', name: 'Prezent / Darowizna', icon: 'Gift', color: '#fca5a5', type: 'income' },
  { id: 'cat-sale', name: 'Sprzedaż w sieci', icon: 'Tag', color: '#0ea5e9', type: 'income' },
  { id: 'cat-invest', name: 'Zyski z Inwestycji', icon: 'TrendingUp', color: '#d946ef', type: 'income' },
  { id: 'cat-pocket', name: 'Kieszonkowe / Gotówka', icon: 'PiggyBank', color: '#fcd34d', type: 'income' },
  { id: 'cat-other-inc', name: 'Inne Przychody', icon: 'PlusCircle', color: '#94a3b8', type: 'income' },
];

const generateMockData = () => {
  const transactions = [];
  const today = new Date();
  
  // Seed past 3 months
  for (let i = 0; i < 40; i++) {
    const isIncome = i % 8 === 0;
    const amount = isIncome ? (Math.random() * 3000 + 4000) : (Math.random() * 200 + 20);
    const categoryId = isIncome ? 'cat-salary' : CATEGORIES[Math.floor(Math.random() * (CATEGORIES.length - 1))].id;
    const date = subDays(today, Math.floor(Math.random() * 90));
    
    transactions.push({
      id: uuidv4(),
      amount: parseFloat(amount.toFixed(2)),
      categoryId,
      title: isIncome ? 'Wypłata miesięczna' : `Zakupy ${i}`,
      date: date.toISOString(),
      type: isIncome ? 'income' : 'expense'
    });
  }
  
  return {
    transactions: transactions.sort((a, b) => new Date(b.date) - new Date(a.date)),
    budgetLimits: {
      'cat-housing': 2000,
      'cat-food': 1500,
      'cat-transport': 500,
      'cat-entertainment': 300,
      'cat-health': 200,
    }
  };
};

const USERS_DB_KEY = 'home_budget_app_users';

export const registerUser = (username, password) => {
  const users = JSON.parse(localStorage.getItem(USERS_DB_KEY) || '{}');
  if (users[username]) {
    return { success: false, error: 'Nazwa użytkownika jest już zajęta!' };
  }
  users[username] = password;
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
  
  // Przejmij i wyczyść ewentualne śmieci
  const emptyData = {
    transactions: [],
    budgetLimits: {},
    goals: []
  };
  saveData(username, emptyData);
  return { success: true };
};

export const authenticateUser = (username, password) => {
  const users = JSON.parse(localStorage.getItem(USERS_DB_KEY) || '{}');
  if (!users[username]) {
    return { success: false, error: 'Taki użytkownik nie istnieje. Zarejestruj się.' };
  }
  if (users[username] !== password) {
    return { success: false, error: 'Nieprawidłowe hasło!' };
  }
  return { success: true };
};

export const loadData = (username) => {
  const userKey = `${STORAGE_KEY}_${username}`;
  const data = localStorage.getItem(userKey);
  if (!data) {
    return { transactions: [], budgetLimits: {}, goals: [] };
  }
  return JSON.parse(data);
};

export const saveData = (username, data) => {
  const userKey = `${STORAGE_KEY}_${username}`;
  localStorage.setItem(userKey, JSON.stringify(data));
};

export const changeUserPassword = (username, oldPassword, newPassword) => {
  const users = JSON.parse(localStorage.getItem(USERS_DB_KEY) || '{}');
  if (users[username] !== oldPassword) return { success: false, error: 'Błędne obecne hasło!' };
  users[username] = newPassword;
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
  return { success: true };
};

export const wipeUserData = (username) => {
  const userKey = `${STORAGE_KEY}_${username}`;
  localStorage.removeItem(userKey);
};
