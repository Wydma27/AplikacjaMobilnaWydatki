import React, { useState } from 'react';
import { useBudget } from '../context/BudgetContext';

const LoginPage = () => {
  const { login, register } = useBudget();
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  React.useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      alert("Aby pobrać na iOS (iPhone): Wciśnij ikonę 'Udostępnij' (na dole ekranu) a następnie 'Dodaj do ekranu głównego' 📱");
      return;
    }
    
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    
    if (!username.trim() || !password) {
      setErrorMsg('Wypełnij oba pola!');
      return;
    }

    const accountName = username.trim().toLowerCase();
    
    if (isRegistering) {
      // Rejestracja czyści i tworzy nową bazę w LocalStorage dla tego usera
      const res = register(accountName, password);
      if (!res.success) {
        setErrorMsg(res.error);
      }
    } else {
      // Logowanie przywraca dostęp do starych danych
      const res = login(accountName, password);
      if (!res.success) {
        setErrorMsg(res.error);
      }
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      padding: '2rem'
    }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '360px', padding: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ 
            width: '64px', height: '64px', borderRadius: '20px', 
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            margin: '0 auto 1rem auto', display: 'flex', justifyContent: 'center', alignItems: 'center',
            fontSize: '32px', boxShadow: '0 8px 30px var(--primary-glow)'
          }}>
            💰
          </div>
          <h1 style={{ fontSize: '1.8rem', margin: 0 }}>Budżet Domowy</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
            {isRegistering ? 'Stwórz nowe konto' : 'Zaloguj się do swojego portfela'}
          </p>
        </div>

        {errorMsg && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.2)',
            border: '1px solid var(--danger)',
            color: '#fca5a5',
            padding: '10px',
            borderRadius: '12px',
            marginBottom: '1rem',
            textAlign: 'center',
            fontSize: '0.85rem'
          }}>
            {errorMsg}
          </div>
        )}

        <div style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem', background: 'rgba(0,0,0,0.3)', padding: '6px', borderRadius: '16px' }}>
          <button 
            type="button"
            onClick={() => { setIsRegistering(false); setErrorMsg(''); }}
            style={{ 
              flex: 1, padding: '10px', borderRadius: '12px', border: 'none', 
              background: !isRegistering ? 'var(--primary)' : 'transparent', 
              color: 'white', fontWeight: '600', transition: 'background 0.3s', cursor: 'pointer'
            }}>Logowanie</button>
          <button 
            type="button"
            onClick={() => { setIsRegistering(true); setErrorMsg(''); }}
            style={{ 
              flex: 1, padding: '10px', borderRadius: '12px', border: 'none', 
              background: isRegistering ? 'var(--secondary)' : 'transparent', 
              color: 'white', fontWeight: '600', transition: 'background 0.3s', cursor: 'pointer'
            }}>Rejestracja</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Nazwa użytkownika</label>
            <input 
              type="text" 
              className="glass-input" 
              placeholder="np. mama, tata" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          
          <div className="input-group">
            <label>{isRegistering ? 'Ustal hasło' : 'Podaj hasło'}</label>
            <input 
              type="password" 
              className="glass-input" 
              placeholder="Twoje hasło" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary" style={{ marginTop: '1.5rem', width: '100%', background: isRegistering ? 'linear-gradient(135deg, var(--secondary), #f472b6)' : '' }}>
            {isRegistering ? 'Załóż nowe konto' : 'Wejdź do aplikacji'}
          </button>
        </form>

        <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <button 
            type="button"
            onClick={handleInstallClick}
            style={{ 
              background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', padding: '12px 20px', 
              borderRadius: '25px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer',
              color: 'var(--text-main)', fontWeight: 'bold', fontSize: '0.9rem', boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
            }}
          >
            📱 Pobierz aplikację na telefon
          </button>
          
          <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>
            Dane zapisywane są tylko w pamięci Twojego urządzenia.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
