import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { theme } from '../styles/theme';
import { RoleBadge } from './ui/Badge';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <nav style={{
      backgroundColor: theme.colors.navy,
      padding:         '0 1.75rem',
      height:          '60px',
      display:         'flex',
      justifyContent:  'space-between',
      alignItems:      'center',
      boxShadow:       '0 1px 0 rgba(255,255,255,0.06)',
      position:        'sticky',
      top:             0,
      zIndex:          100,
    }}>
      <div style={{ display:'flex', alignItems:'center', gap:'0.6rem' }}>
        <span style={{ fontSize:'1.3rem' }}>🎓</span>
        <span style={{ fontSize:'1.05rem', fontWeight:'800', color:'#fff', letterSpacing:'-0.02em' }}>
          UMS
        </span>
        <span style={{ fontSize: theme.font.xs, color:'rgba(255,255,255,0.3)', marginLeft:'0.25rem' }}>
          University Management
        </span>
      </div>

      {user && (
        <div style={{ display:'flex', alignItems:'center', gap:'0.85rem' }}>
          <RoleBadge role={user.role} />
          <span style={{ fontSize: theme.font.sm, color:'rgba(255,255,255,0.75)', fontWeight:'500' }}>
            {user.name}
          </span>
          <button
            onClick={() => navigate('/chat')}
            style={{
              backgroundColor: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: 'rgba(255,255,255,0.75)',
              padding: '0.4rem 0.9rem',
              borderRadius: theme.radius.full,
              fontSize: theme.font.sm,
              fontWeight: '500',
              cursor: 'pointer',
            }}
          >
            AI Chat
          </button>
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: 'rgba(255,255,255,0.08)',
              border:          '1px solid rgba(255,255,255,0.12)',
              color:           'rgba(255,255,255,0.75)',
              padding:         '0.4rem 0.9rem',
              borderRadius:    theme.radius.full,
              fontSize:        theme.font.sm,
              fontWeight:      '500',
              cursor:          'pointer',
              transition:      'all 0.15s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'rgba(255,255,255,0.75)'; }}
          >
            Sign out
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;