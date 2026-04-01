import React from 'react';
import { useBudget } from '../context/BudgetContext';
import { LogOut, Moon, Sun, ChevronRight, User, Settings as SettingsIcon, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { currentUser, logout, theme, toggleTheme } = useBudget();

  return (
    <div className="fade-in main-content">
      <h1 style={{ marginBottom: '1.5rem' }}>Profil</h1>

      {/* Hero Section */}
      <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', marginBottom: '1.5rem' }}>
        <div className="profile-avatar">
          {currentUser ? currentUser[0].toUpperCase() : <User />}
        </div>
        <h2 style={{ margin: '0 0 0.2rem 0' }}>{currentUser}</h2>
        <p style={{ margin: 0, fontSize: '0.9rem' }}>Użytkownik Premium</p>
      </div>

      {/* Settings List */}
      <div className="glass-panel" style={{ padding: '0.2rem', marginBottom: '1.5rem', overflow: 'hidden' }}>
        {/* Night Mode Toggle */}
        <div 
          onClick={toggleTheme}
          style={{ cursor: 'pointer' }}
          className="profile-link"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', pointerEvents: 'none' }}>
            <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '8px', borderRadius: '10px', color: 'var(--primary)' }}>
              {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
            </div>
            <span style={{ fontWeight: 500 }}>Motyw {theme === 'dark' ? 'Ciemny' : 'Jasny'}</span>
          </div>
          <div style={{ width: '40px', height: '22px', background: theme === 'dark' ? 'var(--primary)' : '#cbd5e1', borderRadius: '11px', position: 'relative', transition: '0.3s', pointerEvents: 'none' }}>
             <div style={{ 
               width: '18px', height: '18px', background: 'white', borderRadius: '50%', 
               position: 'absolute', top: '2px', left: theme === 'dark' ? '20px' : '2px', 
               transition: '0.3s' 
             }} />
          </div>
        </div>

        <div style={{ height: '1px', background: 'var(--glass-border)', margin: '0 16px' }} />

        {/* Account Settings */}
        <Link to="/settings" className="profile-link">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', pointerEvents: 'none' }}>
            <div style={{ background: 'rgba(20, 184, 166, 0.1)', padding: '8px', borderRadius: '10px', color: 'var(--accent)' }}>
              <SettingsIcon size={20} />
            </div>
            <span style={{ fontWeight: 500 }}>Ustawienia konta</span>
          </div>
          <ChevronRight size={18} color="var(--text-muted)" style={{ pointerEvents: 'none' }} />
        </Link>

        <div style={{ height: '1px', background: 'var(--glass-border)', margin: '0 16px' }} />

        {/* Privacy & Security */}
        <Link to="/settings" className="profile-link">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', pointerEvents: 'none' }}>
            <div style={{ background: 'rgba(236, 72, 153, 0.1)', padding: '8px', borderRadius: '10px', color: 'var(--secondary)' }}>
              <Shield size={20} />
            </div>
            <span style={{ fontWeight: 500 }}>Prywatność i bezpieczeństwo</span>
          </div>
          <ChevronRight size={18} color="var(--text-muted)" style={{ pointerEvents: 'none' }} />
        </Link>
      </div>

      {/* Logout Button */}
      <button 
        onClick={() => {
          if(window.confirm('Wylogować Cię z aplikacji?')) logout();
        }}
        className="glass-panel" 
        style={{ 
          width: '100%', padding: '18px', display: 'flex', alignItems: 'center', 
          justifyContent: 'center', gap: '10px', color: 'var(--danger)', 
          border: '1px solid rgba(239, 68, 68, 0.2)', background: 'rgba(239, 68, 68, 0.05)',
          cursor: 'pointer', fontWeight: 600, fontSize: '1rem',
          marginTop: '1rem'
        }}
      >
        <LogOut size={20} />
        Wyloguj się
      </button>
    </div>
  );
};

export default Profile;
