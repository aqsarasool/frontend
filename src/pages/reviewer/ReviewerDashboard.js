import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import OnboardingQueue from '../../components/admin/OnboardingQueue';

const ReviewerDashboard = () => {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    try {
      const res = await API.get('/employees');
      setEmployees(res.data || []);
    } catch (error) {
      showToast('Unable to load onboarding reviews', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleDecision = async (employeeId, decision) => {
    try {
      if (decision === 'approve') {
        await API.post(`/onboarding/${employeeId}/approve`);
        showToast('Onboarding approved', 'success');
      } else {
        await API.post(`/onboarding/${employeeId}/reject`);
        showToast('Onboarding marked as not approved', 'warning');
      }
      loadData();
    } catch (error) {
      showToast(decision === 'approve' ? 'Approval failed' : 'Rejection failed', 'error');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={styles.page}>
      <aside style={styles.sidebar}>
        <h2 style={styles.brand}>Onboarding Reviewer</h2>
        <p style={styles.user}>{user?.firstName || 'Reviewer'}</p>
        <button style={styles.navButton} onClick={handleLogout}>Logout</button>
      </aside>
      <main style={styles.main}>
        <h2 style={styles.header}>Review onboarding requests</h2>
        <div style={styles.card}>
          <OnboardingQueue employees={employees} onDecision={handleDecision} loading={loading} />
        </div>
      </main>
    </div>
  );
};

const styles = {
  page: { display: 'flex', minHeight: '100vh', background: '#f8fafc' },
  sidebar: { width: '250px', background: '#111827', color: 'white', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' },
  brand: { fontSize: '1.25rem', margin: 0 },
  user: { color: '#cbd5e1' },
  navButton: { background: '#4f46e5', color: 'white', border: 'none', borderRadius: '10px', padding: '0.8rem', cursor: 'pointer' },
  main: { flex: 1, padding: '2rem' },
  header: { fontSize: '1.6rem', fontWeight: 700, marginBottom: '1.2rem' },
  card: { background: 'white', padding: '1.2rem', borderRadius: '16px', boxShadow: '0 8px 30px rgba(0,0,0,0.05)' },
};

export default ReviewerDashboard;
