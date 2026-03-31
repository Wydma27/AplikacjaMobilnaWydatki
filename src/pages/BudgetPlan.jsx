import React, { useState } from 'react';
import { useBudget } from '../context/BudgetContext';

const BudgetPlan = () => {
  const { categories, budgetLimits, updateBudgetLimit, stats } = useBudget();
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');

  const expenseCategories = categories.filter(c => c.type === 'expense');

  const startEditing = (id, currentLimit) => {
    setEditingId(id);
    setEditValue(currentLimit || 0);
  };

  const saveLimit = (id) => {
    updateBudgetLimit(id, parseFloat(editValue) || 0);
    setEditingId(null);
  };

  return (
    <div className="fade-in main-content">
      <h1 style={{ marginBottom: '0.5rem' }}>Planowanie budżetu</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        Zarządzaj limitami w poszczególnych kategoriach.
      </p>

      {expenseCategories.map(cat => {
        const limit = budgetLimits[cat.id] || 0;
        const currentSpent = stats.categoryTotals[cat.id] || 0;
        const paramPerc = limit > 0 ? (currentSpent / limit) * 100 : 0;
        const progressPerc = Math.min(100, Math.max(0, paramPerc));

        let progressColor = 'var(--primary)';
        if (paramPerc > 90) progressColor = 'var(--danger)';
        else if (paramPerc > 75) progressColor = 'var(--warning)';
        else if (paramPerc > 0 && paramPerc < 50) progressColor = 'var(--success)';

        return (
          <div key={cat.id} className="glass-panel" style={{ padding: '16px', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ background: `${cat.color}20`, borderRadius: '12px', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: cat.color }} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.05rem' }}>{cat.name}</h3>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: paramPerc > 100 ? 'var(--danger)' : 'var(--text-muted)' }}>
                    {currentSpent.toFixed(2)} / {limit.toFixed(2)} PLN
                  </p>
                </div>
              </div>

              <div>
                {editingId === cat.id ? (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input 
                      type="number" 
                      className="glass-input" 
                      value={editValue} 
                      onChange={e => setEditValue(e.target.value)}
                      style={{ width: '80px', padding: '6px' }}
                    />
                    <button className="btn-primary" style={{ padding: '6px 12px' }} onClick={() => saveLimit(cat.id)}>
                      OK
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => startEditing(cat.id, limit)}
                    style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.8rem' }}
                  >
                    Zmień limit
                  </button>
                )}
              </div>
            </div>

            <div style={{ background: 'rgba(0,0,0,0.3)', height: '10px', borderRadius: '5px', overflow: 'hidden' }}>
              <div style={{ 
                height: '100%', 
                width: `${progressPerc}%`, 
                background: progressColor, 
                transition: 'width 0.5s ease',
                borderRadius: '5px'
              }} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default BudgetPlan;
