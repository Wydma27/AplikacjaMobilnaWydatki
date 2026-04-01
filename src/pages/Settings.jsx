import React from 'react';
import { useBudget } from '../context/BudgetContext';
import { ArrowLeft, Save, CreditCard, Bell, Globe, Lock, PiggyBank, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
  const { settings, updateSettings, goals, wipeData } = useBudget();
  const navigate = useNavigate();

  const handleCurrencyChange = (e) => {
    updateSettings({ currency: e.target.value });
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
        <h3 style={{ fontSize: '1rem', marginBottom: '1.2rem', color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <PiggyBank size={18} /> Automatyczne oszczędzanie
        </h3>
        
        <div 
          onClick={() => updateSettings({ roundUpsEnabled: !settings.roundUpsEnabled })}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', marginBottom: '1rem' }}
        >
          <div>
            <p style={{ margin: 0, fontWeight: 500, color: 'var(--text-main)' }}>Resztówki (Zaokrąglenia)</p>
            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Odkładaj drobne z każdej transakcji</p>
          </div>
          <div style={{ 
            width: '40px', 
            height: '22px', 
            background: settings.roundUpsEnabled ? 'var(--primary)' : '#cbd5e1', 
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
               left: settings.roundUpsEnabled ? '20px' : '2px', 
               transition: '0.3s' 
             }} />
          </div>
        </div>

        {settings.roundUpsEnabled && (
          <div className="fade-in" style={{ marginTop: '1rem', background: 'rgba(0,0,0,0.2)', padding: '15px', borderRadius: '12px' }}>
            {goals && goals.length > 0 ? (
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label>Wybierz docelową skarbonkę</label>
                <select 
                  className="glass-input" 
                  value={settings.roundUpGoalId || ''} 
                  onChange={(e) => updateSettings({ roundUpGoalId: e.target.value })}
                >
                  <option value="" disabled>-- Wybierz skarbonkę --</option>
                  {goals.map(g => (
                    <option key={g.id} value={g.id}>{g.name}</option>
                  ))}
                </select>
                <p style={{ fontSize: '0.75rem', marginTop: '10px', color: 'var(--text-muted)' }}>
                  Gdy dodasz wydatek np. 14,20 PLN, aplikacja automatycznie zaokrągli go do 15,00 PLN i wpłaci 0,80 PLN na wybraną wyżej skarbonkę.
                </p>
              </div>
            ) : (
              <p style={{ fontSize: '0.85rem', color: 'var(--warning)', margin: 0 }}>
                Aby korzystać z resztówek, musisz najpierw stworzyć swoją pierwszą Skarbonkę (Cel oszczędnościowy) w zakładce "Konta / Cele".
              </p>
            )}
          </div>
        )}
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem', border: '1px solid rgba(239,68,68,0.3)', background: 'linear-gradient(135deg, rgba(239,68,68,0.05), rgba(0,0,0,0.2))' }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '1.2rem', color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <AlertTriangle size={18} /> Zarządzanie kontem
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.2rem' }}>
          Poniższa akcja spowoduje bezpowrotną utratę wszystkich transakcji i celów z tego konta na tym urządzeniu.
        </p>
        <button 
          onClick={handleWipeData}
          className="btn-primary" 
          style={{ width: '100%', background: 'var(--danger)', border: 'none', color: '#fff', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
        >
          <AlertTriangle size={16} /> Wymaż wszystkie dane konta
        </button>
      </div>

      <button onClick={() => navigate(-1)} className="btn-primary">
        <Save size={20} /> Zapisz zmiany
      </button>
    </div>
  );
};

export default Settings;
