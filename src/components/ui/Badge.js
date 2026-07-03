import React from 'react';
import { roleConfig } from '../../styles/theme';

export const RoleBadge = ({ role }) => {
  const cfg = roleConfig[role] || roleConfig.student;
  return (
    <span style={{
      display:        'inline-flex',
      alignItems:     'center',
      gap:            '0.35rem',
      padding:        '0.25rem 0.7rem',
      backgroundColor: cfg.bg,
      color:          cfg.color,
      borderRadius:   '9999px',
      fontSize:       '0.72rem',
      fontWeight:     '700',
      letterSpacing:  '0.04em',
      textTransform:  'uppercase',
    }}>
      <span style={{ width:'6px', height:'6px', borderRadius:'50%', backgroundColor: cfg.dot, flexShrink:0 }} />
      {cfg.label}
    </span>
  );
};

export const CountBadge = ({ count, color = '#6366f1' }) => (
  <span style={{
    display:         'inline-flex',
    alignItems:      'center',
    justifyContent:  'center',
    minWidth:        '22px',
    height:          '22px',
    padding:         '0 6px',
    backgroundColor: color,
    color:           '#fff',
    borderRadius:    '9999px',
    fontSize:        '0.72rem',
    fontWeight:      '700',
  }}>
    {count}
  </span>
);