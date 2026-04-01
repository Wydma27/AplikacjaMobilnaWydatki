import React, { useState } from 'react';
import { useBudget } from '../context/BudgetContext';
import * as Icons from 'lucide-react';

const Goals = () => {
  const { goals, addGoal, addAmountToGoal, deleteGoal, stats } = useBudget();
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [newGoalName, setNewGoalName] = useState('');
  const [newGoalTarget, setNewGoalTarget] = useState('');
  const [newGoalColor, setNewGoalColor] = useState('#f472b6');

  const [activeGoalId, setActiveGoalId] = useState(null);
  const [depositAmount, setDepositAmount] = useState('');

  const handleAddGoal = (e) => {
    e.preventDefault();
    if (!newGoalName.trim() || !newGoalTarget) return;
    addGoal(newGoalName, newGoalTarget, newGoalColor);
    setShowAddGoal(false);
    setNewGoalName('');
    setNewGoalTarget('');
  };

  const handleDeposit = (goalId) => {
    if (!depositAmount) return;
    addAmountToGoal(goalId, depositAmount);
    setDepositAmount('');
    setActiveGoalId(null);
  };

  return (
    <div className="fade-in main-content">
      <h1 className="page-header">Twoje Cele</h1>

      {!showAddGoal ? (
        <button 
          onClick={() => setShowAddGoal(true)} 
          className="btn-primary" 
          style={{ width: '100%', marginBottom: '1.5rem', background: 'linear-gradient(135deg, var(--secondary), #f472b6)' }}
        >
          ➕ Rozpocznij Oszczędzanie na Cel
        </button>
      ) : (
        <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
          <h3 style={{ margin: '0 0 1rem 0' }}>Nowy Cel</h3>
          <form onSubmit={handleAddGoal} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input 
              type="text" 
              className="glass-input" 
              placeholder="Na co zbierasz? (np. Rower)" 
              value={newGoalName}
              onChange={e => setNewGoalName(e.target.value)}
              required
            />
            <input 
              type="number" 
              className="glass-input" 
              placeholder="Kwota docelowa (PLN)" 
              value={newGoalTarget}
              onChange={e => setNewGoalTarget(e.target.value)}
              min="1"
              step="0.01"
              required
            />
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Kolor Skarbonki:</label>
              <input 
                type="color" 
                value={newGoalColor}
                onChange={e => setNewGoalColor(e.target.value)}
                style={{ background: 'none', border: 'none', width: '40px', height: '40px', cursor: 'pointer' }}
              />
            </div>
            
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn-primary" style={{ flex: 1 }}>Dodaj Cel</button>
              <button type="button" onClick={() => setShowAddGoal(false)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', borderRadius: '12px', padding: '0 15px' }}>Anuluj</button>
            </div>
          </form>
        </div>
      )}

      {(!goals || goals.length === 0) && !showAddGoal && (
        <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🐷</div>
          <p>Potrzebujesz nowego telefonu? Samochodu?</p>
          <p>Rozpocznij odkładanie pieniędzy już teraz!</p>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingBottom: '5rem' }}>
        {goals && goals.map(goal => {
          const progress = Math.min((goal.savedAmount / goal.targetAmount) * 100, 100);
          const isCompleted = progress >= 100;

          return (
            <div key={goal.id} className="glass-panel" style={{ padding: '1.5rem', position: 'relative', overflow: 'hidden' }}>
              {isCompleted && (
                <div style={{ position: 'absolute', top: 0, right: 0, background: '#10b981', color: '#fff', fontSize: '0.7rem', fontWeight: 'bold', padding: '4px 12px', borderBottomLeftRadius: '12px' }}>
                  OSIĄGNIĘTO! 🎉
                </div>
              )}
              
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{ background: `${goal.color}20`, padding: '12px', borderRadius: '16px', color: goal.color }}>
                    <Icons.Target size={28} />
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{goal.name}</h3>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      Zebrano: <strong style={{ color: 'var(--text-main)' }}>{goal.savedAmount.toFixed(2)} PLN</strong>
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    if(window.confirm(`Czy na pewno chcesz rozbić skarbonkę "${goal.name}"?\nZebrana kwota (${goal.savedAmount.toFixed(2)} PLN) wróci na Twoje główne saldo.`)) {
                      deleteGoal(goal.id);
                    }
                  }} 
                  style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', opacity: 0.6 }}
                >
                  <Icons.Trash2 size={18} />
                </button>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.05)', height: '12px', borderRadius: '6px', overflow: 'hidden', margin: '15px 0' }}>
                <div style={{ 
                  height: '100%', 
                  background: isCompleted ? '#10b981' : `linear-gradient(90deg, ${goal.color}, ${goal.color}dd)`, 
                  width: `${progress}%`,
                  transition: 'width 0.5s ease-out'
                }} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <span>{progress.toFixed(1)}%</span>
                <span>Cel: {goal.targetAmount.toFixed(2)} PLN</span>
              </div>

              {!isCompleted && (
                <div style={{ marginTop: '1rem' }}>
                  {activeGoalId === goal.id ? (
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <input 
                        type="number" 
                        className="glass-input" 
                        placeholder="Kwota wpłaty (PLN)" 
                        value={depositAmount}
                        onChange={e => setDepositAmount(e.target.value)}
                        min="0.01" step="0.01"
                      />
                      <button onClick={() => handleDeposit(goal.id)} className="btn-primary" style={{ padding: '0 15px', background: '#10b981' }}>Wpłać</button>
                      <button onClick={() => { setActiveGoalId(null); setDepositAmount(''); }} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', borderRadius: '12px', padding: '0 15px' }}>✖</button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => setActiveGoalId(goal.id)} 
                      style={{ background: 'rgba(255,255,255,0.05)', border: `1px solid ${goal.color}40`, padding: '8px 0', width: '100%', borderRadius: '12px', color: 'var(--text-main)', fontWeight: 'bold', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
                    >
                      <Icons.PiggyBank size={18} color={goal.color} /> Wpłać do skarbonki
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Goals;
