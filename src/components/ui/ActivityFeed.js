import React from 'react';
import { theme } from '../../styles/theme';
import { roleConfig } from '../../styles/theme';

const actionColors = {
  enrolled:  { bg:'#f0fdf4', color:'#16a34a', icon:'📖' },
  created:   { bg:'#eef2ff', color:'#4f46e5', icon:'✨' },
  updated:   { bg:'#fffbeb', color:'#b45309', icon:'✏️' },
  deleted:   { bg:'#fef2f2', color:'#dc2626', icon:'🗑️' },
  joined:    { bg:'#f0f9ff', color:'#0369a1', icon:'👤' },
};

export const ActivityItem = ({ item, index }) => {
  const cfg = actionColors[item.type] || actionColors.created;
  return (
    <div style={{
      display:        'flex',
      alignItems:     'flex-start',
      gap:            '0.85rem',
      padding:        '0.85rem 0',
      borderBottom:   `1px solid ${theme.colors.border}`,
      animation:      'slideUp 0.3s ease both',
      animationDelay: `${index * 0.04}s`,
    }}>
      <div style={{
        width:           '34px',
        height:          '34px',
        borderRadius:    '50%',
        backgroundColor: cfg.bg,
        display:         'flex',
        alignItems:      'center',
        justifyContent:  'center',
        fontSize:        '0.9rem',
        flexShrink:      0,
      }}>
        {cfg.icon}
      </div>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{
          fontSize:   theme.font.sm,
          color:      theme.colors.text,
          fontWeight: '500',
          lineHeight: '1.4',
        }}>
          {item.message}
        </div>
        <div style={{
          fontSize:   theme.font.xs,
          color:      theme.colors.textLight,
          marginTop:  '0.2rem',
        }}>
          {item.time}
        </div>
      </div>
    </div>
  );
};

const ActivityFeed = ({ items = [] }) => (
  <div>
    {items.length === 0 ? (
      <div style={{
        textAlign:  'center',
        padding:    '2rem',
        color:      theme.colors.textLight,
        fontSize:   theme.font.sm,
      }}>
        No recent activity yet.
      </div>
    ) : (
      items.map((item, i) => (
        <ActivityItem key={i} item={item} index={i} />
      ))
    )}
  </div>
);

export default ActivityFeed;