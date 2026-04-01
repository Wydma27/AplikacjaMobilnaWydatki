import React, { useState } from 'react';
import { useBudget } from '../context/BudgetContext';
import { Lock, ShieldAlert, Key, AlertTriangle, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Security = () => {
  const { changePassword, wipeData } = useBudget();
  const navigate = useNavigate();

  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handlePasswordChange = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (newPassword.length < 4) {
      setError('Nowe hasło musi mieć przynajmniej 4 znaki.');
      return;
    }

    const res = changePassword(oldPassword, newPassword);
    if (res.success) {
      setSuccess('Twoje hasło zostało pomyślnie zmienione.');
      setOldPassword('');
      setNewPassword('');
    } else {
      setError(res.error);
    }
  };

  const handleWipeData = () => {
    if (window.confirm('UWAGA! Ta operacja jest całkowicie nieodwracalna. Wszystkie Twoje transakcje, wyznaczone cele i ustawienia zostaną bezpowrotnie usunięte z urządzenia. Czy na pewno chcesz wyczyścić konto?')) {
      wipeData();
      alert('Twoje dane zostały pomyślnie wymazane.');
      navigate('/');
    }
  };

  return (
    <div className="fade-in main-content">
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '1.5rem' }}>
        <button className="btn-icon" onClick={() => navigate('/settings')} style={{ width: '40px', height: '40px' }} title="Wróć">
          <ArrowLeft size={20} />
        </button>
        <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Prywatność i Bezpieczeństwo</h1>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '1.2rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Key size={20} color="var(--primary)" /> Zmiana Hasła
        </h3>
        
        {error && <div className="fade-in" style={{ background: 'rgba(239,68,68,0.2)', color: '#fca5a5', padding: '10px 15px', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.85rem' }}>{error}</div>}
        {success && <div className="fade-in" style={{ background: 'rgba(16,185,129,0.2)', color: '#6ee7b7', padding: '10px 15px', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.85rem' }}>{success}</div>}

        <form onSubmit={handlePasswordChange} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label>Obecne hasło</label>
            <input 
              type="password" 
              className="glass-input" 
              value={oldPassword} 
              onChange={(e) => setOldPassword(e.target.value)} 
              placeholder="••••••••"
              required 
            />
          </div>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label>Nowe hasło</label>
            <input 
              type="password" 
              className="glass-input" 
              value={newPassword} 
              onChange={(e) => setNewPassword(e.target.value)} 
              placeholder="Przynajmniej 4 znaki"
              required 
            />
          </div>
          <button type="submit" className="btn-primary" style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'center', gap: '8px' }}>
            <Lock size={18} /> Zaktualizuj Hasło
          </button>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem', border: '1px solid rgba(239,68,68,0.3)', background: 'linear-gradient(135deg, rgba(239,68,68,0.05), rgba(0,0,0,0.2))' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '1.2rem', color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldAlert size={20} /> Strefa Zagrożenia
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.5 }}>
          Poniższa akcja spowoduje <strong>bezpowrotną utratę</strong> całej historii Twoich transakcji, celów oraz limitów budżetowych. Twoje konto pozostanie aktywne, ale zostanie wyzerowane.
        </p>

        <button 
          onClick={handleWipeData}
          style={{ 
            width: '100%', 
            background: 'var(--danger)', 
            color: 'white', 
            border: 'none', 
            padding: '12px', 
            borderRadius: '12px', 
            fontWeight: 'bold', 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            gap: '8px',
            cursor: 'pointer' 
          }}
        >
          <AlertTriangle size={18} /> Wymaż wszystkie dane konta
        </button>
      </div>

    </div>
  );
};

export default Security;
