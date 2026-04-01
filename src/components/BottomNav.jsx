import React from 'react';
import { Home, PieChart, Clock, Target, Plus, User } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Główna', icon: <Home size={22} /> },
    { path: '/stats', label: 'Statystyki', icon: <PieChart size={22} /> },
    { path: '/add', label: 'Dodaj', icon: <Plus size={28} />, isCenter: true },
    { path: '/goals', label: 'Cele', icon: <Target size={22} /> },
    { path: '/profile', label: 'Profil', icon: <User size={22} /> },
  ];

  return (
    <div className="bottom-nav-container">
      <div className="glass-panel" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0',
        borderRadius: '24px',
        background: 'rgba(25, 28, 41, 0.85)',
        border: '1px solid rgba(255,255,255,0.1)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: '0 10px 40px rgba(0,0,0,0.6)',
        height: '70px',
        position: 'relative'
      }}>
        {navItems.map((item, idx) => {
          const isActive = location.pathname === item.path;
          
          if (item.isCenter) {
            return (
              <div key={idx} style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                <button 
                  onClick={() => navigate(item.path)}
                  style={{
                    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                    border: 'none',
                    borderRadius: '50%',
                    width: '60px',
                    height: '60px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    color: 'white',
                    transform: 'translateY(-25px)',
                    boxShadow: '0 8px 24px rgba(99, 102, 241, 0.5)',
                    cursor: 'pointer',
                    position: 'absolute'
                  }}
                >
                  {item.icon}
                </button>
                {/* Etykieta przycisku plus schowana zeby byl sam piekny przycisk */}
              </div>
            );
          }

          return (
            <button
              key={idx}
              onClick={() => navigate(item.path)}
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
                cursor: 'pointer',
                transition: 'color 0.2s',
                height: '100%'
              }}
            >
              <div style={{
                background: isActive ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                padding: '8px',
                borderRadius: '16px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                transition: 'all 0.3s'
              }}>
                {item.icon}
              </div>
              <span style={{ 
                fontSize: '10px', 
                fontWeight: isActive ? '700' : '500', 
                whiteSpace: 'nowrap'
              }}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;
