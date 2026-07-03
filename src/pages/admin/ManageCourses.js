import React, { useEffect, useState, useCallback } from 'react';
import API from '../../api/axios';
import { useToast } from '../../context/ToastContext';
import ActionButton from '../../components/ActionButton';
import Modal from '../../components/ui/Modal';
import FormField, { SelectField } from '../../components/FormField';
import SearchBar from '../../components/ui/SearchBar';
import EmptyState from '../../components/ui/EmptyState';
import { CountBadge } from '../../components/ui/Badge';
import { SkeletonCard } from '../../components/SkeletonRow';
import { theme } from '../../styles/theme';
import CourseDetail from '../course/CourseDetail';

const emptyForm = { course_name:'', description:'', teacher_id:'' };

const CourseCard = ({ course, onEdit, onDelete, onOpen, index }) => (
  <div
    className="course-card"
    style={{
      backgroundColor: '#fff',
      borderRadius:    theme.radius.lg,
      border:          `1px solid ${theme.colors.border}`,
      boxShadow:       theme.shadow.md,
      padding:         '1.5rem',
      display:         'flex',
      flexDirection:   'column',
      gap:             '0.85rem',
      transition:      'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
      animation:       'slideUp 0.3s ease both',
      animationDelay:  `${Math.min(index, 8) * 0.04}s`,
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform   = 'translateY(-2px)';
      e.currentTarget.style.boxShadow   = theme.shadow.lg;
      e.currentTarget.style.borderColor = theme.colors.primary;
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform   = 'translateY(0)';
      e.currentTarget.style.boxShadow   = theme.shadow.md;
      e.currentTarget.style.borderColor = theme.colors.border;
    }}
  >
    {/* Title */}
    <div>
      <div style={{
        fontSize:     theme.font.lg,
        fontWeight:   '800',
        color:        theme.colors.text,
        marginBottom: '0.4rem',
        lineHeight:   '1.3',
      }}>
        {course.course_name}
      </div>
      <div style={{
        fontSize:   theme.font.sm,
        color:      theme.colors.textMuted,
        lineHeight: '1.55',
        minHeight:  '38px',
      }}>
        {course.description || 'No description provided.'}
      </div>
    </div>

    {/* Divider */}
    <div style={{ height:'1px', backgroundColor: theme.colors.border }} />

    {/* Faculty */}
    <div style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
      <div style={{
        width:           '28px',
        height:          '28px',
        borderRadius:    '50%',
        backgroundColor: theme.colors.primarySoft,
        color:           theme.colors.primary,
        display:         'flex',
        alignItems:      'center',
        justifyContent:  'center',
        fontSize:        '0.8rem',
        fontWeight:      '700',
        flexShrink:      0,
      }}>
        {course.teacher_name ? course.teacher_name[0].toUpperCase() : '?'}
      </div>
      <div>
        <div style={{
          fontSize:      theme.font.xs,
          color:         theme.colors.textLight,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          fontWeight:    '700',
        }}>
          Faculty
        </div>
        <div style={{
          fontSize:   theme.font.sm,
          color:      theme.colors.textMuted,
          fontWeight: '500',
        }}>
          {course.teacher_name || 'Unassigned'}
        </div>
      </div>
      {/* Enrollment count */}
      <div style={{ marginLeft:'auto', textAlign:'right' }}>
        <div style={{
          fontSize:      theme.font.xs,
          color:         theme.colors.textLight,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          fontWeight:    '700',
        }}>
          Students
        </div>
        <div style={{
          fontSize:   theme.font.sm,
          color:      theme.colors.textMuted,
          fontWeight: '600',
        }}>
          {course.enrollment_count ?? 0}
        </div>
      </div>
    </div>

    {/* Actions */}
    <div style={{ display:'flex', gap:'0.5rem' }}>
      <ActionButton
        variant="primary"
        fullWidth
        style={{ fontSize: theme.font.sm, padding:'0.45rem' }}
        onClick={() => onOpen(course)}
      >
        📖 Open
      </ActionButton>
      <ActionButton
        variant="ghost"
        fullWidth
        style={{ fontSize: theme.font.sm, padding:'0.45rem' }}
        onClick={() => onEdit(course)}
      >
        ✏️ Edit
      </ActionButton>
      <ActionButton
        variant="danger"
        fullWidth
        style={{ fontSize: theme.font.sm, padding:'0.45rem' }}
        onClick={() => onDelete(course.id, course.course_name)}
      >
        🗑
      </ActionButton>
    </div>
  </div>
);

const ManageCourses = () => {
  const [courses, setCourses]               = useState([]);
  const [teachers, setTeachers]             = useState([]);
  const [loading, setLoading]               = useState(true);
  const [saving, setSaving]                 = useState(false);
  const [modalOpen, setModalOpen]           = useState(false);
  const [editCourse, setEditCourse]         = useState(null);
  const [form, setForm]                     = useState(emptyForm);
  const [error, setError]                   = useState('');
  const [search, setSearch]                 = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const { showToast }                       = useToast();

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    try {
      const res = await API.get('/courses');
      setCourses(res.data);
    } catch {
      showToast('Could not load courses.', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const fetchTeachers = useCallback(async () => {
    try {
      const res = await API.get('/users');
      setTeachers(res.data.filter(u => u.role === 'teacher'));
    } catch {}
  }, []);

  useEffect(() => { fetchCourses(); fetchTeachers(); }, [fetchCourses, fetchTeachers]);

  // ─── Course detail view ──────────────────────────────────────────────────────
  if (selectedCourse) {
    return (
      <CourseDetail
        course={selectedCourse}
        onBack={() => {
          setSelectedCourse(null);
          fetchCourses(); // refresh count after possible changes
        }}
      />
    );
  }

  // ─── Filtered list ───────────────────────────────────────────────────────────
  const filtered = courses.filter(c =>
    c.course_name.toLowerCase().includes(search.toLowerCase()) ||
    (c.teacher_name || '').toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setEditCourse(null); setForm(emptyForm); setError(''); setModalOpen(true);
  };

  const openEdit = c => {
    setEditCourse(c);
    setForm({
      course_name: c.course_name,
      description: c.description || '',
      teacher_id:  c.teacher_id ? String(c.teacher_id) : '',
    });
    setError('');
    setModalOpen(true);
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    setCourses(prev => prev.filter(c => c.id !== id));
    try {
      await API.delete(`/courses/${id}`);
      showToast(`"${name}" deleted.`, 'warning');
    } catch {
      showToast('Could not delete.', 'error');
      fetchCourses();
    }
  };

  const handleSubmit = async () => {
    if (!form.course_name.trim()) { setError('Course name is required.'); return; }
    setSaving(true); setError('');
    try {
      const payload = {
        ...form,
        teacher_id: form.teacher_id ? Number(form.teacher_id) : null,
      };
      if (editCourse) {
        await API.put(`/courses/${editCourse.id}`, payload);
        showToast('Course updated.', 'success');
      } else {
        await API.post('/courses', payload);
        showToast('Course created.', 'success');
      }
      setModalOpen(false);
      fetchCourses();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {/* Header */}
      <div style={{
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'space-between',
        flexWrap:       'wrap',
        gap:            '1rem',
        marginBottom:   '1.5rem',
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:'0.6rem' }}>
          <span style={{ fontSize:'1.3rem' }}>📚</span>
          <h2 style={{
            fontSize:      theme.font.xl,
            fontWeight:    '800',
            color:         theme.colors.text,
            letterSpacing: '-0.03em',
            margin:        0,
          }}>
            Courses
          </h2>
          {!loading && (
            <CountBadge count={courses.length} color={theme.colors.primary} />
          )}
        </div>
        <div style={{ display:'flex', gap:'0.75rem', flexWrap:'wrap', alignItems:'center' }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search courses…" />
          <ActionButton onClick={openAdd}>+ Add Course</ActionButton>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap:                 '1.25rem',
        }}>
          {Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div style={{
          backgroundColor: '#fff',
          borderRadius:    theme.radius.lg,
          border:          `1px dashed ${theme.colors.border}`,
        }}>
          {search ? (
            <EmptyState
              icon="🔍"
              title="No results"
              subtitle={`No courses match "${search}"`}
            />
          ) : (
            <EmptyState
              icon="📚"
              title="No courses yet"
              subtitle="Create your first course and assign a faculty member."
              action={<ActionButton onClick={openAdd}>+ Add Course</ActionButton>}
            />
          )}
        </div>
      ) : (
        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap:                 '1.25rem',
        }}>
          {filtered.map((c, i) => (
            <CourseCard
              key={c.id}
              course={c}
              index={i}
              onOpen={setSelectedCourse}
              onEdit={openEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editCourse ? 'Edit Course' : 'New Course'}
      >
        {error && (
          <div style={{
            backgroundColor: theme.colors.dangerSoft,
            border:          '1px solid #fecaca',
            color:           theme.colors.danger,
            padding:         '0.7rem 1rem',
            borderRadius:    theme.radius.md,
            marginBottom:    '1.25rem',
            fontSize:        theme.font.sm,
          }}>
            {error}
          </div>
        )}
        <FormField
          label="Course name"
          placeholder="e.g. Introduction to Computer Science"
          value={form.course_name}
          onChange={e => setForm({...form, course_name: e.target.value})}
          autoFocus
        />
        <FormField
          label="Description"
          type="textarea"
          placeholder="Brief course overview…"
          value={form.description}
          onChange={e => setForm({...form, description: e.target.value})}
        />
        <SelectField
          label="Assign faculty"
          value={form.teacher_id}
          onChange={e => setForm({...form, teacher_id: e.target.value})}
        >
          <option value="">— Unassigned —</option>
          {teachers.map(t => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </SelectField>
        <div style={{ display:'flex', gap:'0.75rem', marginTop:'1.25rem' }}>
          <ActionButton fullWidth loading={saving} onClick={handleSubmit}>
            {editCourse ? 'Save changes' : 'Create course'}
          </ActionButton>
          <ActionButton fullWidth variant="ghost" onClick={() => setModalOpen(false)}>
            Cancel
          </ActionButton>
        </div>
      </Modal>
    </>
  );
};

export default ManageCourses;