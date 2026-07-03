import React, { useEffect, useState, useCallback } from 'react';
import API from '../../api/axios';
import { useToast } from '../../context/ToastContext';
import UserListSection from '../../components/ui/UserListSection';
import UserFormModal   from '../../components/ui/UserFormModal';
import { theme } from '../../styles/theme';

const sectionConfig = {
  admins: {
    role:         'admin',
    role_id:      '1',
    title:        'Admins',
    icon:         '🛡️',
    accentColor:  '#9d174d',
    emptyIcon:    '🛡️',
    emptyTitle:   'No admins yet',
    emptySubtitle:'Add the first administrator account.',
    roleOptions:  [{ value:'1', label:'Admin' }],
  },
  faculty: {
    role:         'teacher',
    role_id:      '2',
    title:        'Faculty',
    icon:         '🎓',
    accentColor:  theme.colors.primary,
    emptyIcon:    '🎓',
    emptyTitle:   'No faculty members yet',
    emptySubtitle:'Add faculty members to assign them to courses.',
    roleOptions:  [{ value:'2', label:'Faculty' }],
  },
  students: {
    role:         'student',
    role_id:      '3',
    title:        'Students',
    icon:         '📖',
    accentColor:  '#16a34a',
    emptyIcon:    '📖',
    emptyTitle:   'No students yet',
    emptySubtitle:'Students will appear here once accounts are created.',
    roleOptions:  [{ value:'3', label:'Student' }],
  },
};

const ManageAllUsers = ({ activeSection }) => {
  const [allUsers, setAllUsers]   = useState([]);
  const [loading, setLoading]     = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editUser, setEditUser]   = useState(null);
  const [saving, setSaving]       = useState(false);
  const [formError, setFormError] = useState('');
  const { showToast }             = useToast();

  const cfg = sectionConfig[activeSection] || sectionConfig.admins;

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await API.get('/users');
      setAllUsers(res.data);
    } catch {
      showToast('Could not load users.', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const filtered = allUsers.filter(u => u.role === cfg.role);

  const openAdd = () => {
    setEditUser(null);
    setFormError('');
    setModalOpen(true);
  };

  const openEdit = (user) => {
    setEditUser(user);
    setFormError('');
    setModalOpen(true);
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Remove "${name}"?`)) return;
    setAllUsers(prev => prev.filter(u => u.id !== id));
    try {
      await API.delete(`/users/${id}`);
      showToast(`${name} removed.`, 'warning');
    } catch {
      showToast('Could not remove user.', 'error');
      fetchUsers();
    }
  };

  const handleSubmit = async (form) => {
    if (!form.name.trim() || !form.email.trim()) {
      setFormError('Name and email are required.');
      return;
    }
    setSaving(true);
    setFormError('');
    try {
      const payload = { ...form, role_id: Number(form.role_id) };
      if (editUser) {
        await API.put(`/users/${editUser.id}`, payload);
        showToast(`${form.name} updated.`, 'success');
      } else {
        await API.post('/users', payload);
        showToast(`${form.name} added to ${cfg.title}.`, 'success');
      }
      setModalOpen(false);
      fetchUsers();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Something went wrong.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <UserListSection
        key={activeSection}
        title={cfg.title}
        icon={cfg.icon}
        users={filtered}
        loading={loading}
        onAdd={openAdd}
        onEdit={openEdit}
        onDelete={handleDelete}
        accentColor={cfg.accentColor}
        emptyIcon={cfg.emptyIcon}
        emptyTitle={cfg.emptyTitle}
        emptySubtitle={cfg.emptySubtitle}
      />

      <UserFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        editUser={editUser}
        defaultRole={cfg.role_id}
        roleOptions={cfg.roleOptions}
        loading={saving}
        error={formError}
      />
    </>
  );
};

export default ManageAllUsers;