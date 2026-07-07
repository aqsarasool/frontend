import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #eef2ff, #f8fafc)',
  },
  card: {
    backgroundColor: '#fff',
    padding: '3rem',
    borderRadius: '16px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
    textAlign: 'center',
    maxWidth: '480px',
  },
  icon: { fontSize: '3.5rem', marginBottom: '1rem' },
  title: { fontSize: '1.5rem', fontWeight: '600', color: '#111827', marginBottom: '0.75rem' },
  message: { color: '#64748b', marginBottom: '2rem', lineHeight: '1.6' },
  btn: {
    padding: '0.75rem 2rem',
    backgroundColor: '#4f46e5',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
};

const Unauthorized = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const goToDashboard = () => {
    if (user?.role === 'admin') navigate('/admin');
    else if (user?.role === 'reviewer') navigate('/reviewer');
    else if (user?.role === 'employee') navigate('/employee');
    else navigate('/login');
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.icon}>🔒</div>
        <h2 style={styles.title}>Access Denied</h2>
        <p style={styles.message}>You do not have permission to view this page. You will be redirected to your dashboard.</p>
        <button style={styles.btn} onClick={goToDashboard}>Go to My Dashboard</button>
      </div>
    </div>
  );
};

export default Unauthorized;