import React from 'react';
import { useBudget } from '../context/BudgetContext';
import { TrendingUp, TrendingDown, ArrowRight, User } from 'lucide-react';
import { format } from 'date-fns';
import { pl } from 'date-fns/locale';
import { Link, useNavigate } from 'react-router-dom';
import { Lightbulb, Info } from 'lucide-react';

const Dashboard = () => {
  const { stats, currentMonthTransactions, categories, selectedDate, nextMonth, prevMonth, currentUser } = useBudget();
  const navigate = useNavigate();

  const getCategoryTheme = (id) => categories.find(c => c.id === id) || categories[categories.length - 1];

  return (
    <div className="fade-in main-content">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Cześć, <strong style={{color: 'var(--text-main)', textTransform: 'capitalize'}}>{currentUser}</strong>!</p>
          <h1 style={{ fontSize: '1.5rem', margin: 0 }}>Twój Budżet</h1>
        </div>
        <button 
          onClick={() => navigate('/profile')} 
          title="Profil" 
          style={{ 
            border: '1px solid var(--glass-border)', 
            cursor: 'pointer', 
            width: '42px', 
            height: '42px', 
            borderRadius: '12px', 
            background: 'var(--bg-panel)', 
            backdropFilter: 'blur(10px)',
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            color: 'var(--primary)',
            boxShadow: 'var(--glass-shadow)'
          }}
        >
          <User size={20} />
        </button>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: '-20px', top: '-20px', width: '100px', height: '100px', background: 'var(--primary-glow)', filter: 'blur(30px)', borderRadius: '50%' }}></div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <button className="btn-icon" onClick={prevMonth}>&lt;</button>
          <strong style={{ textTransform: 'capitalize' }}>{format(selectedDate, 'MMM yyyy', { locale: pl })}</strong>
          <button className="btn-icon" onClick={nextMonth}>&gt;</button>
        </div>

        <p style={{ textAlign: 'center', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Aktualne Saldo</p>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '1.5rem', background: 'linear-gradient(to right, #fff, #a5b4fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          {stats.totalBalance.toFixed(2)} PLN
        </h2>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '6px', borderRadius: '50%' }}>
              <TrendingUp size={16} color="var(--success)" />
            </div>
            <div>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>DOCHÓD</p>
              <p style={{ fontWeight: 'bold' }}>+{stats.income.toFixed(2)}</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ background: 'rgba(239, 68, 68, 0.2)', padding: '6px', borderRadius: '50%' }}>
              <TrendingDown size={16} color="var(--danger)" />
            </div>
            <div>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>WYDATKI</p>
              <p style={{ fontWeight: 'bold' }}>-{stats.expense.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>

      <Link to="/goals" className="glass-panel" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '15px', padding: '1.2rem', marginBottom: '1.5rem', background: 'linear-gradient(135deg, rgba(244,114,182,0.1), rgba(99,102,241,0.1))', border: '1px solid rgba(244,114,182,0.3)', cursor: 'pointer' }}>
        <div style={{ fontSize: '2.5rem' }}>🐷</div>
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: '0 0 4px 0', color: '#f472b6', fontSize: '1.1rem' }}>Moje Skarbonki</h3>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>Odkładaj na cele i śledź postępy</p>
        </div>
        <ArrowRight size={20} color="var(--text-muted)" />
      </Link>

      <Link to="/subscriptions" className="glass-panel" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '15px', padding: '1.2rem', marginBottom: '1.5rem', background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(220, 38, 38, 0.05))', border: '1px solid rgba(239, 68, 68, 0.2)', cursor: 'pointer' }}>
        <div style={{ fontSize: '2.5rem' }}>🔄</div>
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: '0 0 4px 0', color: 'var(--danger)', fontSize: '1.1rem' }}>Stałe Wydatki</h3>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>Zarządzaj subskrypcjami i rachunkami</p>
        </div>
        <ArrowRight size={20} color="var(--text-muted)" />
      </Link>

      <div className="glass-panel" style={{ padding: '1.2rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
          <Lightbulb size={20} color="var(--warning)" />
          <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Budżetowy Asystent</h3>
        </div>
        
        {stats.expense > stats.income && stats.income > 0 ? (
          <div className="insight-card" style={{ borderLeftColor: 'var(--danger)' }}>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main)' }}>
              Twoje wydatki w tym miesiącu przewyższają dochody. Rozważ ograniczenie kategorii opcjonalnych.
            </p>
          </div>
        ) : stats.expense > 0 ? (
          <div className="insight-card" style={{ borderLeftColor: 'var(--success)' }}>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main)' }}>
              Świetnie! Twoje wydatki stanowią tylko {((stats.expense / stats.income) * 100).toFixed(0)}% Twoich zarobków.
            </p>
          </div>
        ) : (
          <div className="insight-card" style={{ borderLeftColor: 'var(--accent)' }}>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main)' }}>
              Zacznij dodawać transakcje, aby otrzymać spersonalizowane porady finansowe.
            </p>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1.2rem', margin: 0 }}>Ostatnie Transakcje</h3>
        <Link to="/history" style={{ color: 'var(--primary)', textDecoration: 'none', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
          Zobacz wszystko <ArrowRight size={14} />
        </Link>
      </div>

      <div style={{ paddingBottom: '2rem' }}>
        {currentMonthTransactions.length === 0 ? (
           <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '2rem' }}>Brak transakcji w tym miesiącu.</p>
        ) : (
          currentMonthTransactions.slice(0, 5).map(tx => {
            const cat = getCategoryTheme(tx.categoryId);
            const isIncome = tx.type === 'income';
            return (
              <div key={tx.id} className="glass-panel" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', marginBottom: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ background: `${cat.color}20`, borderRadius: '12px', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: cat.color }}>
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: cat.color }} />
                  </div>
                  <div>
                    <p style={{ fontWeight: '600', fontSize: '0.95rem', margin: 0 }}>{tx.title}</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>{format(new Date(tx.date), 'dd MMM yyyy', { locale: pl })} • {cat.name}</p>
                  </div>
                </div>
                <div style={{ fontWeight: 'bold', color: isIncome ? 'var(--success)' : 'var(--text-main)' }}>
                  {isIncome ? '+' : '-'}{tx.amount.toFixed(2)} PLN
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
};

export default Dashboard;
