import React, { useEffect, useState } from 'react';

const styles = {
  container: {
    position: 'fixed',
    top: '1.5rem',
    right: '1.5rem',
    zIndex: 9999,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  toast: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.85rem 1.25rem',
    borderRadius: '10px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
    fontSize: '0.92rem',
    fontWeight: '500',
    minWidth: '260px',
    maxWidth: '360px',
    transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  icon: { fontSize: '1.1rem', flexShrink: 0 },
  message: { flex: 1, lineHeight: '1.4' },
  close: {
    background: 'none',
    border: 'none',
    fontSize: '1rem',
    cursor: 'pointer',
    opacity: 0.5,
    padding: '0',
    lineHeight: '1',
    flexShrink: 0,
  },
  progress: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    height: '3px',
    borderRadius: '0 0 10px 10px',
    transition: 'width linear',
  },
};

const toastTypes = {
  success: {
    background: '#f0fdf4',
    color:      '#166534',
    border:     '1px solid #bbf7d0',
    icon:       '✅',
    progress:   '#22c55e',
  },
  error: {
    background: '#fef2f2',
    color:      '#991b1b',
    border:     '1px solid #fecaca',
    icon:       '❌',
    progress:   '#ef4444',
  },
  info: {
    background: '#eff6ff',
    color:      '#1e40af',
    border:     '1px solid #bfdbfe',
    icon:       'ℹ️',
    progress:   '#3b82f6',
  },
  warning: {
    background: '#fffbeb',
    color:      '#92400e',
    border:     '1px solid #fde68a',
    icon:       '⚠️',
    progress:   '#f59e0b',
  },
};

const DURATION = 3500;

const ToastItem = ({ toast, onRemove }) => {
  const [visible, setVisible]   = useState(false);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    // Fade in
    requestAnimationFrame(() => setVisible(true));

    // Progress bar countdown
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, 100 - (elapsed / DURATION) * 100);
      setProgress(remaining);
      if (remaining === 0) clearInterval(interval);
    }, 30);

    // Fade out then remove
    const fadeTimer = setTimeout(() => setVisible(false), DURATION - 350);
    const removeTimer = setTimeout(() => onRemove(toast.id), DURATION);

    return () => {
      clearInterval(interval);
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [toast.id, onRemove]);

  const type = toastTypes[toast.type] || toastTypes.success;

  return (
    <div
      style={{
        ...styles.toast,
        background:  type.background,
        color:       type.color,
        border:      type.border,
        position:    'relative',
        overflow:    'hidden',
        opacity:     visible ? 1 : 0,
        transform:   visible ? 'translateX(0)' : 'translateX(120%)',
      }}
    >
      <span style={styles.icon}>{type.icon}</span>
      <span style={styles.message}>{toast.message}</span>
      <button
        style={{ ...styles.close, color: type.color }}
        onClick={() => onRemove(toast.id)}
      >
        ✕
      </button>
      <div
        style={{
          ...styles.progress,
          width:      `${progress}%`,
          background: type.progress,
        }}
      />
    </div>
  );
};

const Toast = ({ toasts, removeToast }) => (
  <div style={styles.container}>
    {toasts.map(t => (
      <ToastItem key={t.id} toast={t} onRemove={removeToast} />
    ))}
  </div>
);

export default Toast;