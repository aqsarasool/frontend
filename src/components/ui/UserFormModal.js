import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import FormField, { SelectField } from '../FormField';
import ActionButton from '../ActionButton';
import { theme } from '../../styles/theme';

const UserFormModal = ({
  open,
  onClose,
  onSubmit,
  editUser = null,
  defaultRole = '3',
  roleOptions,
  loading = false,
  error = '',
}) => {
  const [form, setForm] = useState({ name:'', email:'', password:'', role_id: defaultRole });

  useEffect(() => {
    if (open) {
      setForm(editUser
        ? { name: editUser.name, email: editUser.email, password: '', role_id: String(editUser.role_id ?? getRoleId(editUser.role)) }
        : { name:'', email:'', password:'', role_id: defaultRole }
      );
    }
  }, [open, editUser, defaultRole]);

  const getRoleId = r => r === 'admin' ? '1' : r === 'teacher' ? '2' : '3';

  const f = (k, v) => setForm(p => ({ ...p, [k]: v }));

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editUser ? `Edit — ${editUser.name}` : 'New User'}
    >
      {error && (
        <div style={{
          backgroundColor: theme.colors.dangerSoft,
          border:          `1px solid #fecaca`,
          color:           theme.colors.danger,
          padding:         '0.7rem 1rem',
          borderRadius:    theme.radius.md,
          marginBottom:    '1.25rem',
          fontSize:        theme.font.sm,
          animation:       'slideUp 0.2s ease',
        }}>
          {error}
        </div>
      )}

      <div style={{ display:'flex', flexDirection:'column', gap:'0.1rem' }}>
        <FormField
          label="Full name"
          placeholder="e.g. Dr. Sarah Ahmed"
          value={form.name}
          onChange={e => f('name', e.target.value)}
          autoFocus
        />
        <FormField
          label="Email address"
          type="email"
          placeholder="e.g. sarah@university.edu"
          value={form.email}
          onChange={e => f('email', e.target.value)}
        />
        <FormField
          label={editUser ? 'New password (leave blank to keep)' : 'Password'}
          type="password"
          placeholder="••••••••"
          value={form.password}
          onChange={e => f('password', e.target.value)}
        />
        {roleOptions && (
          <SelectField
            label="Role"
            value={form.role_id}
            onChange={e => f('role_id', e.target.value)}
          >
            {roleOptions.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </SelectField>
        )}
      </div>

      <div style={{ display:'flex', gap:'0.75rem', marginTop:'1.5rem' }}>
        <ActionButton fullWidth loading={loading} onClick={() => onSubmit(form)}>
          {editUser ? 'Save changes' : 'Create user'}
        </ActionButton>
        <ActionButton fullWidth variant="ghost" onClick={onClose}>Cancel</ActionButton>
      </div>
    </Modal>
  );
};

export default UserFormModal;