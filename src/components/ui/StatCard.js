import React from 'react';
import { theme } from '../../styles/theme';

const StatCard = ({ icon, label, value, sub, color = theme.colors.primary, index = 0 }) => (
  <div style={{
    backgroundColor: '#fff',
    borderRadius:    theme.radius.lg,
    border:          `1px solid ${theme.colors.border}`,
    boxShadow:       theme.shadow.md,
    padding:         '1.5rem',
    display:         'flex',
    flexDirection:   'column',
    gap:             '1rem',
    animation:       'slideUp 0.35s ease both',
    animationDelay:  `${index * 0.07}s`,
    transition:      'transform 0.2s ease, box-shadow 0.2s ease',
  }}
  onMouseEnter={e => {
    e.currentTarget.style.transform = 'translateY(-2px)';
    e.currentTarget.style.boxShadow = theme.shadow.lg;
  }}
  onMouseLeave={e => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = theme.shadow.md;
  }}
  >
    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
      <div style={{
        width:           '44px',
        height:          '44px',
        borderRadius:    theme.radius.md,
        backgroundColor: `${color}18`,
        display:         'flex',
        alignItems:      'center',
        justifyContent:  'center',
        fontSize:        '1.3rem',
      }}>
        {icon}
      </div>
      {sub && (
        <span style={{
          fontSize:        theme.font.xs,
          fontWeight:      '600',
          color:           theme.colors.success,
          backgroundColor: theme.colors.successSoft,
          padding:         '0.2rem 0.55rem',
          borderRadius:    theme.radius.full,
        }}>
          {sub}
        </span>
      )}
    </div>
    <div>
      <div style={{
        fontSize:      '2rem',
        fontWeight:    '800',
        color:         theme.colors.text,
        lineHeight:    '1',
        marginBottom:  '0.3rem',
        letterSpacing: '-0.04em',
      }}>
        {value}
      </div>
      <div style={{
        fontSize:   theme.font.sm,
        color:      theme.colors.textMuted,
        fontWeight: '500',
      }}>
        {label}
      </div>
    </div>
  </div>
);

export default StatCard;