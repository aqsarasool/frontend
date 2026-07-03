import React from 'react';
import { theme } from '../../styles/theme';
import ActionButton from '../ActionButton';

const typeConfig = {
  pdf:          { icon:'📄', label:'PDF',          bg:'#fef2f2', color:'#dc2626' },
  document:     { icon:'📝', label:'Document',     bg:'#eff6ff', color:'#2563eb' },
  presentation: { icon:'📊', label:'Presentation', bg:'#fff7ed', color:'#ea580c' },
  video:        { icon:'🎬', label:'Video',        bg:'#fdf4ff', color:'#9333ea' },
  notes:        { icon:'📓', label:'Notes',        bg:'#f0fdf4', color:'#16a34a' },
  link:         { icon:'🔗', label:'Link',         bg:'#f0f9ff', color:'#0284c7' },
};

const MaterialCard = ({ material, canManage, onEdit, onDelete, onTogglePublish, index = 0 }) => {
  const cfg = typeConfig[material.material_type] || typeConfig.notes;

  const handleOpen = () => {
    if (material.file_url) window.open(material.file_url, '_blank');
  };

  return (
    <div style={{
      backgroundColor: '#fff',
      borderRadius:    theme.radius.lg,
      border:          `1px solid ${theme.colors.border}`,
      boxShadow:       theme.shadow.md,
      padding:         '1.5rem',
      display:         'flex',
      gap:             '1.25rem',
      alignItems:      'flex-start',
      transition:      'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
      animation:       'slideUp 0.3s ease both',
      animationDelay:  `${Math.min(index,8)*0.04}s`,
      opacity:         material.is_published ? 1 : 0.65,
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
      {/* Type icon */}
      <div style={{
        width:           '48px',
        height:          '48px',
        borderRadius:    theme.radius.md,
        backgroundColor: cfg.bg,
        display:         'flex',
        alignItems:      'center',
        justifyContent:  'center',
        fontSize:        '1.4rem',
        flexShrink:      0,
      }}>
        {cfg.icon}
      </div>

      {/* Content */}
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:'0.5rem', marginBottom:'0.35rem' }}>
          <div style={{ fontSize: theme.font.md, fontWeight:'700', color: theme.colors.text, lineHeight:'1.3' }}>
            {material.title}
          </div>
          <div style={{ display:'flex', gap:'0.4rem', flexShrink:0, flexWrap:'wrap' }}>
            <span style={{
              backgroundColor: cfg.bg,
              color:           cfg.color,
              padding:         '0.18rem 0.6rem',
              borderRadius:    theme.radius.full,
              fontSize:        theme.font.xs,
              fontWeight:      '700',
              textTransform:   'uppercase',
              letterSpacing:   '0.06em',
            }}>
              {cfg.label}
            </span>
            {canManage && (
              <span style={{
                backgroundColor: material.is_published ? theme.colors.successSoft : '#f1f5f9',
                color:           material.is_published ? '#16a34a' : theme.colors.textMuted,
                padding:         '0.18rem 0.6rem',
                borderRadius:    theme.radius.full,
                fontSize:        theme.font.xs,
                fontWeight:      '700',
              }}>
                {material.is_published ? 'Published' : 'Draft'}
              </span>
            )}
          </div>
        </div>

        {material.description && (
          <div style={{ fontSize: theme.font.sm, color: theme.colors.textMuted, marginBottom:'0.75rem', lineHeight:'1.55' }}>
            {material.description}
          </div>
        )}

        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'0.5rem' }}>
          <div style={{ fontSize: theme.font.xs, color: theme.colors.textLight }}>
            Added by {material.created_by_name} · {new Date(material.created_at).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}
          </div>

          <div style={{ display:'flex', gap:'0.4rem', flexWrap:'wrap' }}>
            {material.file_url && (
              <ActionButton
                variant="info"
                style={{ fontSize: theme.font.xs, padding:'0.3rem 0.75rem' }}
                onClick={handleOpen}
              >
                Open →
              </ActionButton>
            )}
            {canManage && (
              <>
                <ActionButton
                  variant="ghost"
                  style={{ fontSize: theme.font.xs, padding:'0.3rem 0.75rem' }}
                  onClick={() => onTogglePublish(material)}
                >
                  {material.is_published ? 'Unpublish' : 'Publish'}
                </ActionButton>
                <ActionButton
                  variant="ghost"
                  style={{ fontSize: theme.font.xs, padding:'0.3rem 0.75rem' }}
                  onClick={() => onEdit(material)}
                >
                  ✏️ Edit
                </ActionButton>
                <ActionButton
                  variant="danger"
                  style={{ fontSize: theme.font.xs, padding:'0.3rem 0.75rem' }}
                  onClick={() => onDelete(material.id)}
                >
                  🗑
                </ActionButton>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaterialCard;