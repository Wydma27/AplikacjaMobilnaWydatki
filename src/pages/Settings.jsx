import React from 'react';
import { useBudget } from '../context/BudgetContext';
import { ArrowLeft, Save, CreditCard, Bell, Globe, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
  const { settings, updateSettings } = useBudget();
  const navigate = useNavigate();

  const handleCurrencyChange = (e) => {
    updateSettings({ currency: e.target.value });
  };

  return (
    <div className="fade-in main-content">
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '2rem' }}>
        <button onClick={() => navigate(-1)} className="btn-icon">
          <ArrowLeft size={20} />
        </button>
        <h1 style={{ margin: 0 }}>Ustawienia</h1>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '1.2rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Globe size={18} /> Preferencje
        </h3>
        
        <div className="input-group">
          <label>Główna waluta</label>
          <select 
            className="glass-input" 
            value={settings.currency} 
            onChange={handleCurrencyChange}
          >
            <option value="PLN">PLN (Złoty polski)</option>
            <option value="EUR">EUR (Euro)</option>
            <option value="USD">USD (Dolar amerykański)</option>
            <option value="GBP">GBP (Funt brytyjski)</option>
          </select>
        </div>

        <div 
          onClick={() => updateSettings({ notificationsEnabled: !settings.notificationsEnabled })}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1rem', cursor: 'pointer' }}
        >
          <div>
            <p style={{ margin: 0, fontWeight: 500, color: 'var(--text-main)' }}>Powiadomienia push</p>
            <p style={{ margin: 0, fontSize: '0.8rem' }}>Przypomnienia o wydatkach</p>
          </div>
          <div style={{ 
            width: '40px', 
            height: '22px', 
            background: settings.notificationsEnabled ? 'var(--primary)' : '#cbd5e1', 
            borderRadius: '11px', 
            position: 'relative', 
            transition: '0.3s' 
          }}>
             <div style={{ 
               width: '18px', 
               height: '18px', 
               background: 'white', 
               borderRadius: '50%', 
               position: 'absolute', 
               top: '2px', 
               left: settings.notificationsEnabled ? '20px' : '2px', 
               transition: '0.3s' 
             }} />
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '1.2rem', color: 'var(--secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Lock size={18} /> Bezpieczeństwo
        </h3>
        
        <button className="btn-primary" style={{ background: 'var(--card-bg)', border: '1px solid var(--glass-border)', color: 'var(--text-main)', boxShadow: 'none' }}>
          Zmień hasło
        </button>
        
        <p style={{ fontSize: '0.75rem', marginTop: '1rem', textAlign: 'center' }}>
          Ostatnia zmiana hasła: 31 marca 2026
        </p>
      </div>

      <button onClick={() => navigate(-1)} className="btn-primary">
        <Save size={20} /> Zapisz zmiany
      </button>
    </div>
  );
};

export default Settings;
