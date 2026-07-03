import React from 'react';
import { useNavigate } from 'react-router-dom';

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f2f5',
  },
  card: {
    backgroundColor: '#fff',
    padding: '3rem',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    textAlign: 'center',
    maxWidth: '480px',
  },
  code:    { fontSize: '5rem', fontWeight: '700', color: '#e94560', lineHeight: '1' },
  title:   { fontSize: '1.5rem', fontWeight: '600', color: '#1a1a2e', margin: '1rem 0 0.75rem' },
  message: { color: '#666', marginBottom: '2rem', lineHeight: '1.6' },
  btn: {
    padding: '0.75rem 2rem',
    backgroundColor: '#1a1a2e',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: '600',
  },
};

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.code}>404</div>
        <h2 style={styles.title}>Page Not Found</h2>
        <p style={styles.message}>
          The page you are looking for does not exist or you do not have permission to access it.
        </p>
        <button style={styles.btn} onClick={() => navigate('/login')}>
          Back to Login
        </button>
      </div>
    </div>
  );
};

export default NotFound;