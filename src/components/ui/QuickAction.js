import React from 'react';
import { theme } from '../../styles/theme';

const QuickAction = ({ icon, label, desc, color, onClick, index = 0 }) => (
  <button
    onClick={onClick}
    style={{
      display:         'flex',
      alignItems:      'center',
      gap:             '1rem',
      padding:         '1rem 1.25rem',
      backgroundColor: '#fff',
      border:          `1px solid ${theme.colors.border}`,
      borderRadius:    theme.radius.lg,
      cursor:          'pointer',
      width:           '100%',
      textAlign:       'left',
      transition:      'all 0.18s ease',
      boxShadow:       theme.shadow.sm,
      animation:       'slideUp 0.3s ease both',
      animationDelay:  `${index * 0.06}s`,
    }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor     = color;
      e.currentTarget.style.backgroundColor = `${color}08`;
      e.currentTarget.style.transform       = 'translateX(3px)';
      e.currentTarget.style.boxShadow       = theme.shadow.md;
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor     = theme.colors.border;
      e.currentTarget.style.backgroundColor = '#fff';
      e.currentTarget.style.transform       = 'translateX(0)';
      e.currentTarget.style.boxShadow       = theme.shadow.sm;
    }}
  >
    <div style={{
      width:           '40px',
      height:          '40px',
      borderRadius:    theme.radius.md,
      backgroundColor: `${color}18`,
      display:         'flex',
      alignItems:      'center',
      justifyContent:  'center',
      fontSize:        '1.1rem',
      flexShrink:      0,
    }}>
      {icon}
    </div>
    <div>
      <div style={{
        fontSize:   theme.font.md,
        fontWeight: '700',
        color:      theme.colors.text,
        marginBottom:'0.15rem',
      }}>
        {label}
      </div>
      <div style={{
        fontSize: theme.font.xs,
        color:    theme.colors.textMuted,
      }}>
        {desc}
      </div>
    </div>
    <span style={{
      marginLeft: 'auto',
      color:      theme.colors.textLight,
      fontSize:   '1rem',
    }}>
      →
    </span>
  </button>
);

export default QuickAction;