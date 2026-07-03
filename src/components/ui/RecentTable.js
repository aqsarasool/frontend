import React from 'react';
import { theme } from '../../styles/theme';
import { RoleBadge } from './Badge';

const RecentTable = ({ rows = [], type = 'users' }) => {
  if (rows.length === 0) return (
    <div style={{ padding:'2rem', textAlign:'center', color: theme.colors.textLight, fontSize: theme.font.sm }}>
      Nothing to show yet.
    </div>
  );

  if (type === 'users') return (
    <div>
      {rows.map((u, i) => {
        const initials = u.name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
        const palettes = [['#eef2ff','#6366f1'],['#f0fdf4','#22c55e'],['#fff7ed','#f97316'],['#fdf2f8','#ec4899'],['#eff6ff','#3b82f6']];
        const [bg, fg] = palettes[u.id % palettes.length];
        return (
          <div key={u.id} style={{
            display:      'flex',
            alignItems:   'center',
            gap:          '0.85rem',
            padding:      '0.75rem 0',
            borderBottom: i < rows.length-1 ? `1px solid ${theme.colors.border}` : 'none',
            animation:    'slideUp 0.3s ease both',
            animationDelay: `${i * 0.04}s`,
          }}>
            <div style={{ width:'36px', height:'36px', borderRadius:'50%', backgroundColor:bg, color:fg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.78rem', fontWeight:'700', flexShrink:0 }}>
              {initials}
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontSize: theme.font.sm, fontWeight:'600', color: theme.colors.text, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{u.name}</div>
              <div style={{ fontSize: theme.font.xs, color: theme.colors.textMuted, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{u.email}</div>
            </div>
            <RoleBadge role={u.role} />
          </div>
        );
      })}
    </div>
  );

  if (type === 'courses') return (
    <div>
      {rows.map((c, i) => (
        <div key={c.id} style={{
          display:      'flex',
          alignItems:   'center',
          gap:          '0.85rem',
          padding:      '0.75rem 0',
          borderBottom: i < rows.length-1 ? `1px solid ${theme.colors.border}` : 'none',
          animation:    'slideUp 0.3s ease both',
          animationDelay: `${i * 0.04}s`,
        }}>
          <div style={{ width:'36px', height:'36px', borderRadius: theme.radius.md, backgroundColor: theme.colors.primarySoft, color: theme.colors.primary, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1rem', flexShrink:0 }}>
            📚
          </div>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ fontSize: theme.font.sm, fontWeight:'600', color: theme.colors.text, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{c.course_name}</div>
            <div style={{ fontSize: theme.font.xs, color: theme.colors.textMuted }}>{c.teacher_name || 'No faculty assigned'}</div>
          </div>
          <div style={{ fontSize: theme.font.xs, color: theme.colors.textLight, flexShrink:0 }}>
            {c.enrollment_count ?? 0} enrolled
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecentTable;