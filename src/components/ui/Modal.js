import React, { useEffect } from 'react';
import { theme } from '../../styles/theme';

const Modal = ({ open, onClose, title, children, width = '480px' }) => {
  useEffect(() => {
    const handler = e => e.key === 'Escape' && onClose();
    if (open) document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      style={{
        position:        'fixed',
        inset:           0,
        backgroundColor: 'rgba(15,23,42,0.5)',
        display:         'flex',
        alignItems:      'center',
        justifyContent:  'center',
        zIndex:          1000,
        padding:         '1rem',
        animation:       'overlayIn 0.18s ease',
        backdropFilter:  'blur(3px)',
      }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div style={{
        backgroundColor: '#fff',
        borderRadius:    theme.radius.xl,
        width:           '100%',
        maxWidth:        width,
        boxShadow:       theme.shadow.xl,
        animation:       'scaleIn 0.22s cubic-bezier(0.34,1.46,0.64,1)',
        maxHeight:       '92vh',
        overflowY:       'auto',
      }}>
        {/* Header */}
        <div style={{
          display:        'flex',
          justifyContent: 'space-between',
          alignItems:     'center',
          padding:        '1.5rem 1.75rem 1.25rem',
          borderBottom:   `1px solid ${theme.colors.border}`,
        }}>
          <h3 style={{ fontSize: theme.font.lg, fontWeight: '700', color: theme.colors.text, margin: 0 }}>
            {title}
          </h3>
          <button
            onClick={onClose}
            style={{
              background:   'none',
              border:       'none',
              cursor:       'pointer',
              color:        theme.colors.textLight,
              fontSize:     '1.1rem',
              lineHeight:   1,
              padding:      '0.3rem',
              borderRadius: theme.radius.sm,
              transition:   'color 0.15s, background 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = theme.colors.text; e.currentTarget.style.background = theme.colors.bg; }}
            onMouseLeave={e => { e.currentTarget.style.color = theme.colors.textLight; e.currentTarget.style.background = 'none'; }}
          >
            ✕
          </button>
        </div>
        {/* Body */}
        <div style={{ padding: '1.5rem 1.75rem' }}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;