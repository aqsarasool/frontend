import React, { useState, useEffect } from 'react';

const base = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  padding: '0.65rem 1.3rem',
  border: 'none',
  borderRadius: '8px',
  fontSize: '0.92rem',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'transform 0.15s ease, box-shadow 0.15s ease, background 0.2s ease, opacity 0.2s ease',
  userSelect: 'none',
  position: 'relative',
  overflow: 'hidden',
  whiteSpace: 'nowrap',
};

const variants = {
  primary:  { background: '#e94560', color: '#fff', boxShadow: '0 2px 8px rgba(233,69,96,0.25)' },
  secondary:{ background: '#1a1a2e', color: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' },
  danger:   { background: '#e74c3c', color: '#fff', boxShadow: '0 2px 8px rgba(231,76,60,0.25)' },
  info:     { background: '#3498db', color: '#fff', boxShadow: '0 2px 8px rgba(52,152,219,0.25)' },
  ghost:    { background: '#f0f2f5', color: '#555', boxShadow: 'none' },
};

const Spinner = () => (
  <span style={{
    width: '14px', height: '14px',
    border: '2px solid rgba(255,255,255,0.4)',
    borderTop: '2px solid #fff',
    borderRadius: '50%',
    animation: 'spin 0.7s linear infinite',
    flexShrink: 0,
  }} />
);

const ActionButton = ({
  children,
  onClick,
  variant = 'primary',
  loading = false,
  disabled = false,
  fullWidth = false,
  style = {},
}) => {
  const [pressed, setPressed] = useState(false);

  const handleClick = async (e) => {
    if (loading || disabled) return;
    setPressed(true);
    setTimeout(() => setPressed(false), 150);
    onClick && onClick(e);
  };

  const v = variants[variant] || variants.primary;

  return (
    <button
      style={{
        ...base,
        ...v,
        ...(fullWidth ? { width: '100%' } : {}),
        ...(disabled || loading ? { opacity: 0.65, cursor: 'not-allowed', boxShadow: 'none' } : {}),
        ...(pressed ? { transform: 'scale(0.96)' } : {}),
        ...style,
      }}
      onMouseEnter={e => { if (!disabled && !loading) e.currentTarget.style.transform = 'translateY(-1px)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
      onMouseDown={e => { if (!disabled && !loading) e.currentTarget.style.transform = 'scale(0.97)'; }}
      onMouseUp={e => { e.currentTarget.style.transform = 'translateY(-1px)'; }}
      onClick={handleClick}
      disabled={disabled || loading}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
};

export default ActionButton;