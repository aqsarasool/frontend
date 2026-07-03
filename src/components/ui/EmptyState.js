import React from 'react';
import { theme } from '../../styles/theme';

const EmptyState = ({ icon = '📭', title, subtitle, action }) => (
  <div style={{
    display:        'flex',
    flexDirection:  'column',
    alignItems:     'center',
    justifyContent: 'center',
    padding:        '4rem 2rem',
    textAlign:      'center',
  }}>
    <div style={{ fontSize: '2.8rem', marginBottom: '1rem', opacity: 0.6 }}>{icon}</div>
    <div style={{ fontSize: theme.font.lg, fontWeight: '700', color: theme.colors.text, marginBottom: '0.4rem' }}>{title}</div>
    <div style={{ fontSize: theme.font.sm, color: theme.colors.textMuted, maxWidth: '280px', lineHeight: '1.6', marginBottom: action ? '1.5rem' : 0 }}>{subtitle}</div>
    {action}
  </div>
);

export default EmptyState;