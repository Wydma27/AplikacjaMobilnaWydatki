import React, { useState } from 'react';
import { useBudget } from '../context/BudgetContext';
import { Plus, Trash2, CalendarClock, CreditCard } from 'lucide-react';

const Subscriptions = () => {
  const { subscriptions, addSubscription, deleteSubscription, categories } = useBudget();
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0].id);
  const [dayOfMonth, setDayOfMonth] = useState('1');

  const totalMonthly = subscriptions.reduce((sum, sub) => sum + parseFloat(sub.amount), 0);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name || !amount || !dayOfMonth) return;
    addSubscription(name, amount, categoryId, dayOfMonth);
    setShowAdd(false);
    setName('');
    setAmount('');
    setDayOfMonth('1');
  };

  const getCategoryTheme = (id) => categories.find(c => c.id === id) || categories[categories.length - 1];

  return (
    <div className="fade-in main-content">
      <h1 className="page-header">Subskrypcje</h1>

      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>Miesięczny koszt stały</p>
          <h2 style={{ margin: '5px 0 0 0', fontSize: '1.8rem', color: 'var(--danger)' }}>
            -{totalMonthly.toFixed(2)} PLN
          </h2>
        </div>
        <div style={{ background: 'rgba(239, 68, 68, 0.1)', padding: '15px', borderRadius: '50%', color: 'var(--danger)' }}>
          <CalendarClock size={28} />
        </div>
      </div>

      {!showAdd ? (
        <button 
          onClick={() => setShowAdd(true)} 
          className="btn-primary" 
          style={{ width: '100%', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center', gap: '8px' }}
        >
          <Plus size={20} /> Dodaj stały wydatek
        </button>
      ) : (
        <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
          <h3 style={{ margin: '0 0 1rem 0' }}>Nowa Subskrypcja</h3>
          <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="input-group">
              <label>Nazwa (np. Netflix, Czynsz)</label>
              <input type="text" className="glass-input" value={name} onChange={e => setName(e.target.value)} placeholder="Tytuł stałej opłaty" required />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <div className="input-group" style={{ flex: 1, marginBottom: 0 }}>
                <label>Kwota (PLN)</label>
                <input type="number" step="0.01" min="0.01" className="glass-input" value={amount} onChange={e => setAmount(e.target.value)} required />
              </div>
              <div className="input-group" style={{ flex: 1, marginBottom: 0 }}>
                <label>Dzień płatności</label>
                <input type="number" min="1" max="31" className="glass-input" value={dayOfMonth} onChange={e => setDayOfMonth(e.target.value)} required />
              </div>
            </div>
            <div className="input-group">
              <label>Kategoria wydatku</label>
              <select className="glass-input" value={categoryId} onChange={e => setCategoryId(e.target.value)}>
                {categories.filter(c => c.type !== 'income').map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div style={{ display: 'flex', gap: '10px', marginTop: '0.5rem' }}>
              <button type="submit" className="btn-primary" style={{ flex: 1 }}>Zapisz opłatę</button>
              <button type="button" onClick={() => setShowAdd(false)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', borderRadius: '12px', padding: '0 15px', cursor: 'pointer' }}>Anuluj</button>
            </div>
          </form>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingBottom: '5rem' }}>
        {subscriptions.length === 0 && !showAdd && (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '2rem' }}>Brak aktywnych stałych opłat.</p>
        )}
        
        {subscriptions.map(sub => {
          const cat = getCategoryTheme(sub.categoryId);
          return (
            <div key={sub.id} className="glass-panel" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{ background: `${cat.color}20`, padding: '12px', borderRadius: '12px', color: cat.color }}>
                  <CreditCard size={24} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1rem' }}>{sub.name}</h3>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Pobiera się co miesiąc <strong>{sub.dayOfMonth}.-go</strong>
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <strong style={{ color: 'var(--danger)' }}>-{parseFloat(sub.amount).toFixed(2)}</strong>
                <button onClick={() => { if(window.confirm(`Czy na pewno usunąć subskrypcję ${sub.name}?`)) deleteSubscription(sub.id); }} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '5px' }}>
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Subscriptions;
