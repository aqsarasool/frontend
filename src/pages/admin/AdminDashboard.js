import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [stats, setStats] = useState({});
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', username: '', employeeId: '', phone: '', departmentId: '', role: 'employee', status: 'pending', employeeStatus: 'active' });

  const loadData = React.useCallback(async () => {
    try {
      const [employeesRes, departmentsRes] = await Promise.all([
        API.get('/employees', { params: { search, status: statusFilter } }),
        API.get('/departments')
      ]);
      setEmployees(employeesRes.data);
      setDepartments(departmentsRes.data);
      setStats({
        total: employeesRes.data.length,
        active: employeesRes.data.filter((e) => e.employeeStatus === 'active').length,
        inactive: employeesRes.data.filter((e) => e.employeeStatus === 'inactive').length,
        probation: employeesRes.data.filter((e) => e.status === 'pending').length,
        recent: employeesRes.data.slice(0, 4).length,
      });
    } catch (error) {
      showToast('Unable to load dashboard data', 'error');
    }
  }, [showToast, search, statusFilter]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleCreateEmployee = async (e) => {
    e.preventDefault();
    try {
      await API.post('/employees', { ...form, departmentId: Number(form.departmentId) || null });
      showToast('Employee created', 'success');
      setForm({ firstName: '', lastName: '', email: '', username: '', employeeId: '', phone: '', departmentId: '', role: 'employee', status: 'pending', employeeStatus: 'active' });
      loadData();
    } catch (error) {
      showToast(error.response?.data?.message || 'Could not create employee', 'error');
    }
  };

  const handleApprove = async (employeeId) => {
    try {
      await API.post(`/onboarding/${employeeId}/approve`);
      showToast('Onboarding approved', 'success');
      loadData();
    } catch (error) {
      showToast('Approval failed', 'error');
    }
  };

  const handleStatusChange = async (employeeId, employeeStatus) => {
    try {
      await API.patch(`/employees/${employeeId}/status`, { employeeStatus });
      showToast(`Employee ${employeeStatus}`, 'success');
      loadData();
    } catch (error) {
      showToast('Status update failed', 'error');
    }
  };

  const isOnboardingComplete = (employee) => ['approved', 'rejected'].includes(employee.onboardingStatus);
  const userStatusLabel = (employee) => employee.onboardingStatus ? employee.onboardingStatus : 'not started';
  const getToggleLabel = (employee) => (employee.employeeStatus === 'inactive' ? 'Activate' : 'Deactivate');
  const getOnboardingBadgeStyle = (status) => {
    const base = {
      display: 'inline-flex',
      alignItems: 'center',
      padding: '0.35rem 0.75rem',
      borderRadius: '999px',
      fontSize: '0.82rem',
      fontWeight: 600,
      textTransform: 'capitalize',
      letterSpacing: '0.01em',
    };
    if (status === 'approved') return { ...base, background: '#d1fae5', color: '#0f766e' };
    if (status === 'rejected') return { ...base, background: '#fee2e2', color: '#b91c1c' };
    if (status === 'in_progress') return { ...base, background: '#e0f2fe', color: '#075985' };
    return { ...base, background: '#f8fafc', color: '#475569' };
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={styles.page}>
      <aside style={styles.sidebar}>
        <h2 style={styles.brand}>Onboarding HQ</h2>
        <p style={styles.user}>{user?.firstName || 'Admin'}</p>
        <button style={styles.navButton} onClick={handleLogout}>Logout</button>
      </aside>
      <main style={styles.main}>
        <header style={styles.header}>Admin dashboard</header>
        <div style={styles.grid}>
          <div style={styles.card}><strong>{stats.total || 0}</strong><div>Total employees</div></div>
          <div style={styles.card}><strong>{stats.active || 0}</strong><div>Active employees</div></div>
          <div style={styles.card}><strong>{stats.inactive || 0}</strong><div>Inactive employees</div></div>
          <div style={styles.card}><strong>{stats.probation || 0}</strong><div>Employees on probation</div></div>
          <div style={styles.card}><strong>{stats.recent || 0}</strong><div>Recent onboardings</div></div>
        </div>

        <section style={styles.section}>
          <h3>Create employee</h3>
          <form onSubmit={handleCreateEmployee} style={styles.form}>
            <input style={styles.input} placeholder="First name" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} required />
            <input style={styles.input} placeholder="Last name" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} required />
            <input style={styles.input} placeholder="Employee ID" value={form.employeeId} onChange={(e) => setForm({ ...form, employeeId: e.target.value })} required />
            <input style={styles.input} placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <input style={styles.input} placeholder="Username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required />
            <input style={styles.input} placeholder="Password" type="password" value={form.password || ''} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
            <input style={styles.input} placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <select style={styles.input} value={form.departmentId} onChange={(e) => setForm({ ...form, departmentId: e.target.value })}>
              <option value="">Select department</option>
              {departments.map((department) => <option key={department.id} value={department.id}>{department.department_name}</option>)}
            </select>
            <select style={styles.input} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="employee">Employee</option>
              <option value="admin">Admin</option>
            </select>
            <select style={styles.input} value={form.employeeStatus} onChange={(e) => setForm({ ...form, employeeStatus: e.target.value })}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <button style={styles.button} type="submit">Create employee</button>
          </form>
        </section>

        <section style={styles.section}>
          <h3>Employees</h3>
          <div style={styles.toolbar}>
            <input style={styles.input} placeholder="Search employees" value={search} onChange={(e) => setSearch(e.target.value)} />
            <select style={styles.input} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">All statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <button style={styles.button} onClick={() => loadData()}>Apply</button>
          </div>
          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHeaderRow}>
                  <th style={styles.tableHeader}>Name</th>
                  <th style={styles.tableHeader}>Employee ID</th>
                  <th style={styles.tableHeader}>Department</th>
                  <th style={styles.tableHeader}>Role</th>
                  <th style={styles.tableHeader}>Status</th>
                  <th style={styles.tableHeader}>Onboarding</th>
                  <th style={styles.tableHeader}>Username</th>
                  <th style={styles.tableHeader}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.id} style={styles.tableRow}>
                    <td style={styles.tableCell}>{employee.fullName}</td>
                    <td style={styles.tableCell}>{employee.employeeId}</td>
                    <td style={styles.tableCell}>{employee.departmentName || '—'}</td>
                    <td style={styles.tableCell}>{employee.role}</td>
                    <td style={styles.tableCell}>
                      <span style={employee.employeeStatus === 'active' ? styles.statusBadgeActive : styles.statusBadgeInactive}>
                        {employee.employeeStatus}
                      </span>
                    </td>
                    <td style={styles.tableCell}>
                      <span style={getOnboardingBadgeStyle(employee.onboardingStatus)}>{userStatusLabel(employee)}</span>
                    </td>
                    <td style={styles.tableCell}>{employee.username}</td>
                    <td style={styles.tableCell}>
                      <div style={styles.actions}>
                        {!isOnboardingComplete(employee) && (
                          <button style={styles.smallButton} onClick={() => handleApprove(employee.id)}>Approve</button>
                        )}
                        <button
                          style={employee.employeeStatus === 'inactive' ? styles.smallButton : styles.smallButtonSecondary}
                          onClick={() => handleStatusChange(employee.id, employee.employeeStatus === 'inactive' ? 'active' : 'inactive')}
                        >
                          {getToggleLabel(employee)}
                        </button>
                        {isOnboardingComplete(employee) && (
                          <span style={styles.completedBadge}>{userStatusLabel(employee)}</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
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
  header: { fontSize: '1.6rem', fontWeight: 700, marginBottom: '1.5rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1.5rem' },
  card: { background: 'white', padding: '1.2rem', borderRadius: '16px', boxShadow: '0 8px 30px rgba(0,0,0,0.05)' },
  section: { background: 'white', padding: '1.2rem', borderRadius: '16px', boxShadow: '0 8px 30px rgba(0,0,0,0.05)', marginBottom: '1rem' },
  form: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem' },
  input: { padding: '0.75rem', borderRadius: '10px', border: '1px solid #e5e7eb' },
  button: { background: '#4f46e5', color: 'white', border: 'none', borderRadius: '10px', padding: '0.8rem', cursor: 'pointer' },
  smallButton: { background: '#22c55e', color: 'white', border: 'none', borderRadius: '8px', padding: '0.45rem 0.75rem', cursor: 'pointer' },
  smallButtonSecondary: { background: '#ef4444', color: 'white', border: 'none', borderRadius: '8px', padding: '0.45rem 0.75rem', cursor: 'pointer' },
  tableWrapper: { overflowX: 'auto', borderRadius: '18px', boxShadow: '0 20px 50px rgba(15, 23, 42, 0.08)', background: 'white', padding: '1rem' },
  table: { width: '100%', minWidth: '900px', borderCollapse: 'separate', borderSpacing: '0', background: 'white' },
  tableHeaderRow: { background: '#f8fafc' },
  tableHeader: { textAlign: 'left', padding: '1rem 0.75rem', color: '#334155', fontSize: '0.92rem', borderBottom: '1px solid #e2e8f0' },
  tableRow: { transition: 'background 0.2s ease' },
  tableCell: { padding: '0.95rem 0.75rem', borderBottom: '1px solid #e2e8f0', color: '#475569', verticalAlign: 'middle' },
  statusBadgeActive: { display: 'inline-flex', alignItems: 'center', background: '#dcfce7', color: '#166534', borderRadius: '999px', padding: '0.35rem 0.75rem', fontSize: '0.82rem', fontWeight: 700, textTransform: 'capitalize' },
  statusBadgeInactive: { display: 'inline-flex', alignItems: 'center', background: '#fee2e2', color: '#b91c1c', borderRadius: '999px', padding: '0.35rem 0.75rem', fontSize: '0.82rem', fontWeight: 700, textTransform: 'capitalize' },
  completedBadge: { display: 'inline-flex', alignItems: 'center', background: '#e2e8f0', color: '#334155', borderRadius: '999px', padding: '0.35rem 0.75rem', fontSize: '0.82rem', fontWeight: 700, textTransform: 'capitalize' },
  toolbar: { display: 'flex', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' },
  actions: { display: 'flex', gap: '0.35rem', flexWrap: 'wrap' },
};

export default AdminDashboard;