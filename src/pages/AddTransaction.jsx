import React, { useState } from 'react';
import { useBudget } from '../context/BudgetContext';
import { useNavigate } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

const AddTransaction = () => {
  const { categories, addTransaction } = useBudget();
  const navigate = useNavigate();

  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 16));

  const filteredCategories = categories.filter(c => c.type === type);

  // Set default category safely using useEffect
  React.useEffect(() => {
    if (!categoryId && filteredCategories.length > 0) {
      setCategoryId(filteredCategories[0].id);
    }
  }, [categoryId, filteredCategories]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !categoryId || !title || !date) return;

    addTransaction(parseFloat(amount), categoryId, title, date, type);
    navigate('/');
  };

  return (
    <div className="fade-in main-content">
      <h1 style={{ marginBottom: '1.5rem' }}>Nowa Transakcja</h1>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem', background: 'var(--bg-panel)', padding: '6px', borderRadius: '16px' }}>
        <button 
          onClick={() => { setType('expense'); setCategoryId(''); }}
          style={{ 
            flex: 1, 
            padding: '12px', 
            borderRadius: '12px', 
            border: 'none', 
            background: type === 'expense' ? 'var(--danger)' : 'transparent', 
            color: 'white', 
            fontWeight: '600',
            transition: 'background 0.3s'
          }}>Wydatek</button>
        <button 
          onClick={() => { setType('income'); setCategoryId(''); }}
          style={{ 
            flex: 1, 
            padding: '12px', 
            borderRadius: '12px', 
            border: 'none', 
            background: type === 'income' ? 'var(--success)' : 'transparent', 
            color: 'white', 
            fontWeight: '600',
            transition: 'background 0.3s'
          }}>Przychód</button>
      </div>

      <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '1.5rem' }}>
        <div className="input-group">
          <label>Kwota (PLN)</label>
          <input 
            type="number" 
            step="0.01"
            className="glass-input" 
            placeholder="0.00" 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)} 
            required 
            style={{ fontSize: '1.5rem', textAlign: 'center', fontWeight: 'bold' }}
          />
        </div>

        <div className="input-group">
          <label>Tytuł transakcji</label>
          <input 
            type="text" 
            className="glass-input" 
            placeholder="np. Zakupy spożywcze" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            required 
          />
        </div>

        <div className="input-group">
          <label>Kategoria</label>
          <div style={{ position: 'relative' }}>
            <select 
              className="glass-input" 
              value={categoryId} 
              onChange={(e) => setCategoryId(e.target.value)} 
              required
              style={{ width: '100%', appearance: 'none' }}
            >
              <option value="" disabled>Wybierz kategorię</option>
              {filteredCategories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
            <ChevronDown style={{ position: 'absolute', right: '16px', top: '16px', pointerEvents: 'none', color: 'var(--text-muted)' }} size={20} />
          </div>
        </div>

        <div className="input-group">
          <label>Data i czas</label>
          <input 
            type="datetime-local" 
            className="glass-input" 
            value={date} 
            onChange={(e) => setDate(e.target.value)} 
            required 
          />
        </div>

        <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>
          Zatwierdź
        </button>
      </form>
    </div>
  );
};

export default AddTransaction;
