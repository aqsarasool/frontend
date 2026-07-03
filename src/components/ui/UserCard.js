import React from 'react';
import { theme } from '../../styles/theme';
import { RoleBadge } from './Badge';
import ActionButton from '../ActionButton';

const UserCard = ({ user, onEdit, onDelete, index = 0 }) => {
  const initials = user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

  const avatarColors = [
    ['#eef2ff','#6366f1'],
    ['#f0fdf4','#22c55e'],
    ['#fff7ed','#f97316'],
    ['#fdf2f8','#ec4899'],
    ['#eff6ff','#3b82f6'],
  ];
  const [bg, fg] = avatarColors[user.id % avatarColors.length];

  return (
    <div
      className="user-card"
      style={{
        backgroundColor: '#fff',
        borderRadius:    theme.radius.lg,
        padding:         '1.5rem',
        boxShadow:       theme.shadow.md,
        border:          `1px solid ${theme.colors.border}`,
        display:         'flex',
        flexDirection:   'column',
        gap:             '1rem',
        transition:      'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
        animation:       'slideUp 0.3s ease both',
        animationDelay:  `${Math.min(index, 8) * 0.04}s`,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform   = 'translateY(-2px)';
        e.currentTarget.style.boxShadow   = theme.shadow.lg;
        e.currentTarget.style.borderColor = theme.colors.primary;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform   = 'translateY(0)';
        e.currentTarget.style.boxShadow   = theme.shadow.md;
        e.currentTarget.style.borderColor = theme.colors.border;
      }}
    >
      {/* Top row */}
      <div style={{ display:'flex', alignItems:'flex-start', gap:'0.85rem' }}>
        <div style={{
          width:           '44px',
          height:          '44px',
          borderRadius:    '50%',
          backgroundColor: bg,
          color:           fg,
          display:         'flex',
          alignItems:      'center',
          justifyContent:  'center',
          fontSize:        '0.88rem',
          fontWeight:      '700',
          flexShrink:      0,
          letterSpacing:   '0.02em',
        }}>
          {initials}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize:     theme.font.md,
            fontWeight:   '700',
            color:        theme.colors.text,
            marginBottom: '0.2rem',
            whiteSpace:   'nowrap',
            overflow:     'hidden',
            textOverflow: 'ellipsis',
          }}>
            {user.name}
          </div>
          <div style={{
            fontSize:     theme.font.sm,
            color:        theme.colors.textMuted,
            whiteSpace:   'nowrap',
            overflow:     'hidden',
            textOverflow: 'ellipsis',
          }}>
            {user.email}
          </div>
        </div>
        <RoleBadge role={user.role} />
      </div>

      {/* Divider */}
      <div style={{ height:'1px', backgroundColor: theme.colors.border }} />

      {/* Actions */}
      <div style={{ display:'flex', gap:'0.5rem' }}>
        <ActionButton
          variant="ghost"
          fullWidth
          style={{ fontSize: theme.font.sm, padding: '0.45rem' }}
          onClick={() => onEdit(user)}
        >
          ✏️ Edit
        </ActionButton>
        <ActionButton
          variant="danger"
          fullWidth
          style={{ fontSize: theme.font.sm, padding: '0.45rem' }}
          onClick={() => onDelete(user.id, user.name)}
        >
          🗑 Remove
        </ActionButton>
      </div>
    </div>
  );
};

export default UserCard;