import React, { useEffect, useState, useCallback } from 'react';
import API from '../../api/axios';
import { useToast } from '../../context/ToastContext';
import MaterialCard from '../../components/course/MaterialCard';
import Modal from '../../components/ui/Modal';
import FormField, { SelectField } from '../../components/FormField';
import ActionButton from '../../components/ActionButton';
import SearchBar from '../../components/ui/SearchBar';
import EmptyState from '../../components/ui/EmptyState';
import { SkeletonCard } from '../../components/SkeletonRow';
import { theme } from '../../styles/theme';

const emptyForm = { title:'', description:'', material_type:'notes', file_url:'', is_published: true };

const MaterialsTab = ({ courseId, canManage, onCountChange }) => {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState('');
  const [filter, setFilter]       = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem]   = useState(null);
  const [form, setForm]           = useState(emptyForm);
  const [saving, setSaving]       = useState(false);
  const [error, setError]         = useState('');
  const { showToast }             = useToast();

  const fetchMaterials = useCallback(async () => {
    setLoading(true);
    try {
      const res = await API.get(`/materials/course/${courseId}`);
      setMaterials(res.data);
      onCountChange?.(res.data.length);
    } catch { showToast('Could not load materials.','error'); }
    finally   { setLoading(false); }
  }, [courseId, showToast, onCountChange]);

  useEffect(() => { fetchMaterials(); }, [fetchMaterials]);

  const filtered = materials.filter(m => {
    const matchSearch = m.title.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || m.material_type === filter;
    return matchSearch && matchFilter;
  });

  const openAdd  = () => { setEditItem(null); setForm(emptyForm); setError(''); setModalOpen(true); };
  const openEdit = m  => { setEditItem(m); setForm({ title: m.title, description: m.description||'', material_type: m.material_type, file_url: m.file_url||'', is_published: !!m.is_published }); setError(''); setModalOpen(true); };

  const handleSubmit = async () => {
    if (!form.title.trim()) { setError('Title is required.'); return; }
    setSaving(true); setError('');
    try {
      if (editItem) {
        await API.put(`/materials/${editItem.id}`, { ...form, course_id: courseId });
        showToast('Material updated.','success');
      } else {
        await API.post('/materials', { ...form, course_id: courseId });
        showToast('Material added.','success');
      }
      setModalOpen(false); fetchMaterials();
    } catch (err) { setError(err.response?.data?.message || 'Error.'); }
    finally        { setSaving(false); }
  };

  const handleDelete = async id => {
    if (!window.confirm('Delete this material?')) return;
    setMaterials(p => p.filter(m => m.id !== id));
    try { await API.delete(`/materials/${id}`); showToast('Material deleted.','warning'); }
    catch { showToast('Could not delete.','error'); fetchMaterials(); }
  };

  const handleTogglePublish = async m => {
    const next = !m.is_published;
    setMaterials(p => p.map(x => x.id === m.id ? {...x, is_published: next} : x));
    try {
      await API.patch(`/materials/${m.id}/publish`, { is_published: next });
      showToast(next ? 'Published.' : 'Unpublished.','success');
    } catch { fetchMaterials(); }
  };

  const typeFilters = ['all','pdf','document','presentation','video','notes','link'];

  return (
    <div style={{ animation:'fadeIn 0.25s ease' }}>
      {/* Toolbar */}
      <div style={{ display:'flex', gap:'0.75rem', flexWrap:'wrap', alignItems:'center', marginBottom:'1.5rem' }}>
        <SearchBar value={search} onChange={setSearch} placeholder="Search materials…" />
        <div style={{ display:'flex', gap:'0.35rem', flexWrap:'wrap' }}>
          {typeFilters.map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding:         '0.4rem 0.8rem',
              borderRadius:    theme.radius.full,
              border:          `1.5px solid ${filter===f ? theme.colors.primary : theme.colors.border}`,
              backgroundColor: filter===f ? theme.colors.primarySoft : '#fff',
              color:           filter===f ? theme.colors.primary : theme.colors.textMuted,
              fontSize:        theme.font.xs,
              fontWeight:      '600',
              cursor:          'pointer',
              textTransform:   'capitalize',
              transition:      'all 0.15s ease',
            }}>
              {f === 'all' ? 'All' : f}
            </button>
          ))}
        </div>
        {canManage && (
          <ActionButton onClick={openAdd} style={{ marginLeft:'auto' }}>+ Add Material</ActionButton>
        )}
      </div>

      {/* List */}
      {loading ? (
        <div style={{ display:'flex', flexDirection:'column', gap:'0.85rem' }}>
          {Array(4).fill(0).map((_,i) => <SkeletonCard key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ backgroundColor:'#fff', borderRadius: theme.radius.lg, border:`1px dashed ${theme.colors.border}` }}>
          <EmptyState
            icon="📂"
            title={search ? 'No results' : 'No materials yet'}
            subtitle={search ? `Nothing matches "${search}"` : canManage ? 'Upload your first learning material.' : 'No materials have been published yet.'}
            action={canManage && !search ? <ActionButton onClick={openAdd}>+ Add Material</ActionButton> : null}
          />
        </div>
      ) : (
        <div style={{ display:'flex', flexDirection:'column', gap:'0.85rem' }}>
          {filtered.map((m,i) => (
            <MaterialCard
              key={m.id}
              material={m}
              canManage={canManage}
              onEdit={openEdit}
              onDelete={handleDelete}
              onTogglePublish={handleTogglePublish}
              index={i}
            />
          ))}
        </div>
      )}

      {/* Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editItem ? 'Edit Material' : 'Add Material'}>
        {error && (
          <div style={{ backgroundColor: theme.colors.dangerSoft, border:'1px solid #fecaca', color: theme.colors.danger, padding:'0.7rem 1rem', borderRadius: theme.radius.md, marginBottom:'1.25rem', fontSize: theme.font.sm }}>
            {error}
          </div>
        )}
        <FormField label="Title" placeholder="e.g. Week 1 — Introduction Slides" value={form.title} onChange={e => setForm({...form, title: e.target.value})} autoFocus />
        <FormField label="Description" type="textarea" placeholder="Brief description (optional)" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
        <SelectField label="Material Type" value={form.material_type} onChange={e => setForm({...form, material_type: e.target.value})}>
          <option value="pdf">📄 PDF</option>
          <option value="document">📝 Document</option>
          <option value="presentation">📊 Presentation</option>
          <option value="video">🎬 Video Link</option>
          <option value="notes">📓 Notes</option>
          <option value="link">🔗 External Link</option>
        </SelectField>
        <FormField label="File URL or Link" placeholder="https://…" value={form.file_url} onChange={e => setForm({...form, file_url: e.target.value})} />
        <div style={{ display:'flex', alignItems:'center', gap:'0.6rem', marginBottom:'1rem' }}>
          <input type="checkbox" id="pub" checked={form.is_published} onChange={e => setForm({...form, is_published: e.target.checked})} style={{ width:'16px', height:'16px', accentColor: theme.colors.primary }} />
          <label htmlFor="pub" style={{ fontSize: theme.font.sm, color: theme.colors.textMuted, cursor:'pointer' }}>
            Publish immediately
          </label>
        </div>
        <div style={{ display:'flex', gap:'0.75rem' }}>
          <ActionButton fullWidth loading={saving} onClick={handleSubmit}>
            {editItem ? 'Save changes' : 'Add Material'}
          </ActionButton>
          <ActionButton fullWidth variant="ghost" onClick={() => setModalOpen(false)}>Cancel</ActionButton>
        </div>
      </Modal>
    </div>
  );
};

export default MaterialsTab;