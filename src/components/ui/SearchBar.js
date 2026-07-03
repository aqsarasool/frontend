import React from 'react';
import { theme } from '../../styles/theme';

const SearchBar = ({ value, onChange, placeholder = 'Search…' }) => (
  <div style={{ position: 'relative', flex: 1, maxWidth: '320px' }}>
    <span style={{
      position:  'absolute',
      left:      '0.85rem',
      top:       '50%',
      transform: 'translateY(-50%)',
      color:     theme.colors.textLight,
      fontSize:  '1rem',
      pointerEvents: 'none',
    }}>
      🔍
    </span>
    <input
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        width:        '100%',
        padding:      '0.6rem 1rem 0.6rem 2.4rem',
        border:       `1.5px solid ${theme.colors.border}`,
        borderRadius: theme.radius.full,
        fontSize:     theme.font.sm,
        outline:      'none',
        backgroundColor: '#fff',
        color:        theme.colors.text,
        transition:   'border-color 0.2s, box-shadow 0.2s',
      }}
      onFocus={e => {
        e.target.style.borderColor = theme.colors.primary;
        e.target.style.boxShadow   = theme.shadow.focus;
      }}
      onBlur={e => {
        e.target.style.borderColor = theme.colors.border;
        e.target.style.boxShadow   = 'none';
      }}
    />
  </div>
);

export default SearchBar;