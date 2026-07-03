import React from 'react';

const styles = {
  overlay: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '60vh',
    flexDirection: 'column',
    gap: '1rem',
  },
  spinner: {
    width: '48px',
    height: '48px',
    border: '5px solid #f0f0f0',
    borderTop: '5px solid #e94560',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
  text: {
    color: '#888',
    fontSize: '0.95rem',
  },
};

const LoadingSpinner = ({ text = 'Loading...' }) => (
  <>
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    <div style={styles.overlay}>
      <div style={styles.spinner} />
      <span style={styles.text}>{text}</span>
    </div>
  </>
);

export default LoadingSpinner;