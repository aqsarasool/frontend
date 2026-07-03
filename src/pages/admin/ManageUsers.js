import React, { useEffect, useState, useCallback, useRef } from 'react';
import API from '../../api/axios';
import { useToast } from '../../context/ToastContext';
import ActionButton from '../../components/ActionButton';
import FormField, { SelectField } from '../../components/FormField';
import SkeletonRow from '../../components/SkeletonRow';

const s = {
  header:    { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.5rem' },
  title:     { fontSize:'1.3rem', fontWeight:'700', color:'#1a1a2e', letterSpacing:'-0.02em' },
  tableWrap: { backgroundColor:'#fff', borderRadius:'14px', overflow:'hidden', boxShadow:'0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)' },
  table:     { width:'100%', borderCollapse:'collapse' },
  th:        { padding:'0.9rem 1rem', textAlign:'left', backgroundColor:'#f8f9fb', color:'#888', fontSize:'0.75rem', fontWeight:'700', textTransform:'uppercase', letterSpacing:'0.06em', borderBottom:'1px solid #f0f0f0' },
  td:        { padding:'0.95rem 1rem', borderBottom:'1px solid #f7f7f7', fontSize:'0.93rem', color:'#2d2d2d', transition:'background 0.15s ease' },
  badge:     { padding:'0.2rem 0.65rem', borderRadius:'20px', fontSize:'0.75rem', fontWeight:'700', textTransform:'capitalize', display:'inline-block' },
  rowBtns:   { display:'flex', gap:'0.4rem' },
  overlay:   { position:'fixed', top:0, left:0, right:0, bottom:0, backgroundColor:'rgba(15,15,30,0.45)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000, animation:'overlayIn 0.2s ease', backdropFilter:'blur(2px)' },
  modal:     { backgroundColor:'#fff', padding:'2rem', borderRadius:'16px', width:'100%', maxWidth:'440px', boxShadow:'0 24px 64px rgba(0,0,0,0.18)', animation:'scaleIn 0.22s cubic-bezier(0.34,1.56,0.64,1)' },
  modalHead: { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.5rem' },
  modalTitle:{ fontSize:'1.1rem', fontWeight:'700', color:'#1a1a2e' },
  closeBtn:  { background:'none', border:'none', fontSize:'1.2rem', cursor:'pointer', color:'#aaa', lineHeight:1, padding:'0.2rem' },
  errBox:    { backgroundColor:'#fff5f5', border:'1px solid #fecaca', color:'#c0392b', padding:'0.7rem 1rem', borderRadius:'8px', marginBottom:'1rem', fontSize:'0.88rem', animation:'slideUp 0.2s ease' },
  modalFoot: { display:'flex', gap:'0.75rem', marginTop:'1.25rem' },
  emptyCell: { padding:'2.5rem', textAlign:'center', color:'#bbb', fontSize:'0.95rem' },
};

const roleColors = {
  admin:   { background:'#fde8ec', color:'#c0392b' },
  teacher: { background:'#e8f4fd', color:'#2471a3' },
  student: { background:'#e8f8f0', color:'#1e8449' },
};

const emptyForm = { name:'', email:'', password:'', role_id:'3' };

const ManageUsers = () => {
  const [users, setUsers]         = useState([]);
  const [loading, setLoading]     = useState(true);
  const [saving, setSaving]       = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser]   = useState(null);
  const [form, setForm]           = useState(emptyForm);
  const [error, setError]         = useState('');
  const [newId, setNewId]         = useState(null);
  const firstFieldRef             = useRef(null);
  const { showToast }             = useToast();

  const fetchUsers = useCallback(async () => {
    try {
      const res = await API.get('/users');
      setUsers(res.data);
    } catch {
      showToast('Could not load users.', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  useEffect(() => {
    if (showModal) setTimeout(() => firstFieldRef.current?.focus(), 80);
  }, [showModal]);

  const openCreate = () => {
    setEditUser(null); setForm(emptyForm); setError(''); setShowModal(true);
  };

  const openEdit = (u) => {
    setEditUser(u);
    setForm({ name: u.name, email: u.email, password: '', role_id: String(u.role_id ?? getRoleId(u.role)) });
    setError(''); setShowModal(true);
  };

  const closeModal = () => { setShowModal(false); setError(''); };

  const getRoleId = r => r === 'admin' ? '1' : r === 'teacher' ? '2' : '3';

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.email.trim()) {
      setError('Name and email are required.'); return;
    }
    setError(''); setSaving(true);
    try {
      const payload = { ...form, role_id: Number(form.role_id) };
      if (editUser) {
        await API.put(`/users/${editUser.id}`, payload);
        showToast('User updated.', 'success');
      } else {
        const res = await API.post('/users', payload);
        const id = res.data.userId;
        setNewId(id);
        setTimeout(() => setNewId(null), 2200);
        showToast('User added.', 'success');
      }
      closeModal(); fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Remove "${name}"?`)) return;
    try {
      await API.delete(`/users/${id}`);
      setUsers(prev => prev.filter(u => u.id !== id));
      showToast(`${name} removed.`, 'warning');
    } catch {
      showToast('Could not delete user.', 'error');
    }
  };

  return (
    <>
      <style>{`
        .user-row { transition: background 0.15s ease; }
        .user-row:hover td { background: #fafbff !important; }
        .user-row:last-child td { border-bottom: none; }
        .new-row td { animation: highlightRow 2s ease forwards; }
      `}</style>

      <div>
        <div style={s.header}>
          <h2 style={s.title}>Users</h2>
          <ActionButton onClick={openCreate}>+ Add User</ActionButton>
        </div>

        <div style={s.tableWrap}>
          <table style={s.table}>
            <thead>
              <tr>
                {['#','Name','Email','Role','Actions'].map(h => (
                  <th key={h} style={s.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading
                ? Array(4).fill(0).map((_, i) => <SkeletonRow key={i} cols={5} />)
                : users.map((u, i) => (
                  <tr key={u.id} className={`user-row${u.id === newId ? ' new-row' : ''}`}>
                    <td style={{ ...s.td, color:'#bbb', width:'48px' }}>{i + 1}</td>
                    <td style={{ ...s.td, fontWeight:'500' }}>{u.name}</td>
                    <td style={{ ...s.td, color:'#666' }}>{u.email}</td>
                    <td style={s.td}>
                      <span style={{ ...s.badge, ...roleColors[u.role] }}>{u.role}</span>
                    </td>
                    <td style={s.td}>
                      <div style={s.rowBtns}>
                        <ActionButton variant="info"    style={{ padding:'0.35rem 0.85rem', fontSize:'0.82rem' }} onClick={() => openEdit(u)}>Edit</ActionButton>
                        <ActionButton variant="danger"  style={{ padding:'0.35rem 0.85rem', fontSize:'0.82rem' }} onClick={() => handleDelete(u.id, u.name)}>Delete</ActionButton>
                      </div>
                    </td>
                  </tr>
                ))
              }
              {!loading && users.length === 0 && (
                <tr><td colSpan="5" style={s.emptyCell}>No users yet — add the first one.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div style={s.overlay} onClick={e => e.target === e.currentTarget && closeModal()}>
          <div style={s.modal}>
            <div style={s.modalHead}>
              <span style={s.modalTitle}>{editUser ? 'Edit User' : 'New User'}</span>
              <button style={s.closeBtn} onClick={closeModal} aria-label="Close">✕</button>
            </div>
            {error && <div style={s.errBox}>{error}</div>}
            <FormField ref={firstFieldRef} label="Full name"    placeholder="e.g. Sarah Ahmed"   value={form.name}     onChange={e => setForm({...form, name: e.target.value})} />
            <FormField label="Email address" type="email" placeholder="e.g. sarah@uni.edu" value={form.email}    onChange={e => setForm({...form, email: e.target.value})} />
            <FormField label={editUser ? 'New password (leave blank to keep)' : 'Password'} type="password" placeholder="••••••••" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
            <SelectField label="Role" value={form.role_id} onChange={e => setForm({...form, role_id: e.target.value})}>
              <option value="1">Admin</option>
              <option value="2">Teacher</option>
              <option value="3">Student</option>
            </SelectField>
            <div style={s.modalFoot}>
              <ActionButton fullWidth loading={saving} onClick={handleSubmit}>
                {editUser ? 'Save changes' : 'Create user'}
              </ActionButton>
              <ActionButton fullWidth variant="ghost" onClick={closeModal}>Cancel</ActionButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ManageUsers;