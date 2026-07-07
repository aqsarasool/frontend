import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/axios';
import { useToast } from '../../context/ToastContext';
import AIChatWidget from '../../components/AIChatWidget';

const EmployeeDashboard = () => {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const [tasks, setTasks] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [profile, setProfile] = useState({});
  const [profileForm, setProfileForm] = useState({ firstName: '', lastName: '', phone: '', email: '' });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '' });

  const loadData = React.useCallback(async () => {
    try {
      const [tasksRes, docsRes] = await Promise.all([
        API.get(`/onboarding/employees/${user.id}/tasks`),
        API.get('/documents')
      ]);
      setTasks(tasksRes.data);
      setDocuments(docsRes.data);
      setProfile(user);
      setProfileForm({ firstName: user.firstName || '', lastName: user.lastName || '', phone: user.phone || '', email: user.email || '' });
    } catch (error) {
      showToast('Unable to load onboarding data', 'error');
    }
  }, [user, showToast]);

  useEffect(() => {
    if (user) loadData();
  }, [user, loadData]);

  const completeTask = async (taskId) => {
    try {
      await API.post('/onboarding/tasks/complete', { taskId });
      showToast('Task completed', 'success');
      loadData();
    } catch (error) {
      showToast('Task update failed', 'error');
    }
  };

  const updateProfile = async (e) => {
    e.preventDefault();
    try {
      await API.put('/employees/me', { firstName: profileForm.firstName, lastName: profileForm.lastName, phone: profileForm.phone, email: profileForm.email });
      showToast('Profile updated', 'success');
    } catch (error) {
      showToast('Profile update failed', 'error');
    }
  };

  const changePassword = async (e) => {
    e.preventDefault();
    try {
      await API.put('/auth/change-password', passwordForm);
      showToast('Password updated', 'success');
      setPasswordForm({ currentPassword: '', newPassword: '' });
    } catch (error) {
      showToast(error.response?.data?.message || 'Password change failed', 'error');
    }
  };

  return (
    <div style={styles.page}>
      <aside style={styles.sidebar}>
        <h2 style={styles.brand}>Employee Portal</h2>
        <p style={styles.user}>{user?.firstName || 'Employee'}</p>
        <button style={styles.navButton} onClick={logout}>Logout</button>
      </aside>
      <main style={styles.main}>
        <h2 style={styles.header}>Welcome back</h2>
        <div style={styles.grid}>
          <section style={styles.card}><h3>Profile summary</h3><p>{profile.firstName} {profile.lastName}</p><p>{profile.email}</p><p>Status: {profile.employeeStatus || 'active'}</p></section>
          <section style={styles.card}><h3>Onboarding progress</h3><p>{tasks.filter((t) => t.completed).length}/{tasks.length} tasks completed</p></section>
        </div>
        <section style={styles.card}><h3>Profile</h3><form onSubmit={updateProfile} style={styles.form}><input style={styles.input} value={profileForm.firstName} onChange={(e) => setProfileForm({ ...profileForm, firstName: e.target.value })} placeholder="First name" /><input style={styles.input} value={profileForm.lastName} onChange={(e) => setProfileForm({ ...profileForm, lastName: e.target.value })} placeholder="Last name" /><input style={styles.input} value={profileForm.email} onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })} placeholder="Email" /><input style={styles.input} value={profileForm.phone} onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })} placeholder="Phone" /><button style={styles.button} type="submit">Save profile</button></form></section>
        <section style={styles.card}><h3>Change password</h3><form onSubmit={changePassword} style={styles.form}><input style={styles.input} type="password" value={passwordForm.currentPassword} onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })} placeholder="Current password" /><input style={styles.input} type="password" value={passwordForm.newPassword} onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })} placeholder="New password" /><button style={styles.button} type="submit">Change password</button></form></section>
        <section style={styles.card}><h3>Tasks</h3>{tasks.map(task => <div key={task.id} style={styles.taskRow}><span>{task.title}</span><button style={styles.button} onClick={() => completeTask(task.id)}>{task.completed ? 'Completed' : 'Complete'}</button></div>)}</section>
        <section style={styles.card}><h3>Documents</h3>{documents.map(doc => <div key={doc.id}>{doc.document_name}</div>)}</section>
        <section style={styles.card}><h3>AI assistant</h3><AIChatWidget title="Employee AI Assistant" /></section>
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
  header: { marginBottom: '1rem' },
  grid: { display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', marginBottom: '1rem' },
  card: { background: 'white', padding: '1.2rem', borderRadius: '16px', boxShadow: '0 8px 30px rgba(0,0,0,0.05)', marginBottom: '1rem' },
  taskRow: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #e5e7eb', padding: '0.75rem 0' },
  button: { background: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', padding: '0.5rem 0.8rem', cursor: 'pointer' },
  form: { display: 'flex', flexDirection: 'column', gap: '0.75rem' },
  input: { padding: '0.75rem', borderRadius: '10px', border: '1px solid #e5e7eb' },
};

export default EmployeeDashboard;
