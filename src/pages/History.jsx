import React, { useState } from 'react';
import { useBudget } from '../context/BudgetContext';
import { format } from 'date-fns';
import { pl } from 'date-fns/locale';
import { Search, Filter, Trash2 } from 'lucide-react';

const History = () => {
  const { currentMonthTransactions, categories, deleteTransaction, selectedDate, nextMonth, prevMonth } = useBudget();
  const [filter, setFilter] = useState('all');

  const filtered = currentMonthTransactions.filter(tx => {
    if (filter === 'all') return true;
    return tx.type === filter;
  });

  const getCategoryTheme = (id) => categories.find(c => c.id === id) || categories[categories.length - 1];

  return (
    <div className="fade-in main-content">
      <h1 style={{ marginBottom: '1.5rem' }}>Historia Transakcji</h1>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', background: 'var(--bg-panel)', padding: '12px', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
        <button className="btn-icon" style={{ width: '32px', height: '32px' }} onClick={prevMonth}>&lt;</button>
        <strong style={{ textTransform: 'capitalize' }}>{format(selectedDate, 'MMM yyyy', { locale: pl })}</strong>
        <button className="btn-icon" style={{ width: '32px', height: '32px' }} onClick={nextMonth}>&gt;</button>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem' }}>
        <button 
          onClick={() => setFilter('all')}
          style={{ 
            flex: 1, 
            padding: '8px', 
            borderRadius: '12px', 
            border: 'none', 
            background: filter === 'all' ? 'var(--primary)' : 'rgba(255,255,255,0.1)', 
            color: 'white', 
            fontWeight: '600'
          }}>Wszystkie</button>
        <button 
          onClick={() => setFilter('expense')}
          style={{ 
            flex: 1, 
            padding: '8px', 
            borderRadius: '12px', 
            border: 'none', 
            background: filter === 'expense' ? 'var(--danger)' : 'rgba(255,255,255,0.1)', 
            color: 'white', 
            fontWeight: '600'
          }}>Wydatki</button>
        <button 
          onClick={() => setFilter('income')}
          style={{ 
            flex: 1, 
            padding: '8px', 
            borderRadius: '12px', 
            border: 'none', 
            background: filter === 'income' ? 'var(--success)' : 'rgba(255,255,255,0.1)', 
            color: 'white', 
            fontWeight: '600'
          }}>Przychody</button>
      </div>

      <div>
        {filtered.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '2rem' }}>Brak wyników</p>
        ) : (
          filtered.map(tx => {
            const cat = getCategoryTheme(tx.categoryId);
            const isIncome = tx.type === 'income';
            return (
              <div key={tx.id} className="glass-panel" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', marginBottom: '12px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ background: `${cat.color}20`, borderRadius: '14px', width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                     <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: cat.color }} />
                  </div>
                  <div>
                    <p style={{ fontWeight: '600', fontSize: '1.05rem', margin: 0 }}>{tx.title}</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0, marginTop: '2px' }}>{format(new Date(tx.date), 'dd MMM yyyy, HH:mm', { locale: pl })} • {cat.name}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                  <span style={{ fontWeight: 'bold', fontSize: '1.1rem', color: isIncome ? 'var(--success)' : 'var(--text-main)' }}>
                    {isIncome ? '+' : '-'}{tx.amount.toFixed(2)} PLN
                  </span>
                  <button 
                    onClick={() => deleteTransaction(tx.id)}
                    style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}
                    title="Usuń transakcję"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default History;
