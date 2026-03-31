import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { BudgetProvider, useBudget } from './context/BudgetContext';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import Statistics from './pages/Statistics';
import AddTransaction from './pages/AddTransaction';
import BudgetPlan from './pages/BudgetPlan';
import LoginPage from './pages/LoginPage';
import BottomNav from './components/BottomNav';
import Goals from './pages/Goals';

const AppContent = () => {
  const { currentUser } = useBudget();

  if (!currentUser) {
    return <LoginPage />;
  }

  return (
    <BrowserRouter>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/history" element={<History />} />
          <Route path="/stats" element={<Statistics />} />
          <Route path="/add" element={<AddTransaction />} />
          <Route path="/budget" element={<BudgetPlan />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
};

function App() {
  return (
    <BudgetProvider>
      <AppContent />
    </BudgetProvider>
  );
}

export default App;
