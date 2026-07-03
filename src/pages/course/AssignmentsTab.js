import React, { useEffect, useState, useCallback } from 'react';
import API from '../../api/axios';
import { useToast } from '../../context/ToastContext';
import AssignmentCard from '../../components/course/AssignmentCard';
import { SubmitModal, GradeModal } from '../../components/course/SubmissionModal';
import Modal from '../../components/ui/Modal';
import FormField, { SelectField } from '../../components/FormField';
import ActionButton from '../../components/ActionButton';
import EmptyState from '../../components/ui/EmptyState';
import { SkeletonCard } from '../../components/SkeletonRow';
import { theme } from '../../styles/theme';

const emptyForm = { title:'', description:'', due_date:'', total_marks:'100', submission_type:'text' };

const AssignmentsTab = ({ courseId, canManage, onCountChange }) => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading]         = useState(true);
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editItem, setEditItem]           = useState(null);
  const [form, setForm]                   = useState(emptyForm);
  const [saving, setSaving]               = useState(false);
  const [error, setError]                 = useState('');
  const [submitModal, setSubmitModal]     = useState({ open:false, assignment:null });
  const [gradeModal, setGradeModal]       = useState({ open:false, assignment:null, submissions:[] });
  const [submitting, setSubmitting]       = useState(false);
  const [grading, setGrading]             = useState(false);
  const { showToast }                     = useToast();

  const fetchAssignments = useCallback(async () => {
    setLoading(true);
    try {
      const res = await API.get(`/assignments/course/${courseId}`);
      setAssignments(res.data);
      onCountChange?.(res.data.length);
    } catch { showToast('Could not load assignments.','error'); }
    finally   { setLoading(false); }
  }, [courseId, showToast, onCountChange]);

  useEffect(() => { fetchAssignments(); }, [fetchAssignments]);

  const openAdd  = () => { setEditItem(null); setForm(emptyForm); setError(''); setFormModalOpen(true); };
  const openEdit = a  => {
    setEditItem(a);
    setForm({
      title:           a.title,
      description:     a.description || '',
      due_date:        a.due_date?.slice(0,16),
      total_marks:     String(a.total_marks),
      submission_type: a.submission_type,
    });
    setError(''); setFormModalOpen(true);
  };

  const handleSubmitForm = async () => {
    if (!form.title.trim() || !form.due_date) { setError('Title and due date are required.'); return; }
    setSaving(true); setError('');
    try {
      if (editItem) {
        await API.put(`/assignments/${editItem.id}`, { ...form, course_id: courseId, total_marks: Number(form.total_marks) });
        showToast('Assignment updated.','success');
      } else {
        await API.post('/assignments', { ...form, course_id: courseId, total_marks: Number(form.total_marks) });
        showToast('Assignment created.','success');
      }
      setFormModalOpen(false); fetchAssignments();
    } catch (err) { setError(err.response?.data?.message || 'Error.'); }
    finally        { setSaving(false); }
  };

  const handleDelete = async id => {
    if (!window.confirm('Delete this assignment?')) return;
    setAssignments(p => p.filter(a => a.id !== id));
    try { await API.delete(`/assignments/${id}`); showToast('Assignment deleted.','warning'); }
    catch { fetchAssignments(); }
  };

  const openViewSubmissions = async a => {
    try {
      const res = await API.get(`/assignments/${a.id}/submissions`);
      setGradeModal({ open:true, assignment:a, submissions: res.data });
    } catch { showToast('Could not load submissions.','error'); }
  };

  const handleSubmitAssignment = async (payload) => {
    setSubmitting(true);
    try {
      const res = await API.post(`/assignments/${submitModal.assignment.id}/submit`, payload);
      showToast(`Submitted successfully (${res.data.status}).`,'success');
      setSubmitModal({ open:false, assignment:null });
      fetchAssignments();
    } catch (err) { showToast(err.response?.data?.message || 'Submission failed.','error'); }
    finally        { setSubmitting(false); }
  };

  const handleGrade = async (subId, payload) => {
    setGrading(true);
    try {
      await API.patch(`/assignments/submissions/${subId}/grade`, payload);
      showToast('Graded successfully.','success');
      // refresh submissions list
      const res = await API.get(`/assignments/${gradeModal.assignment.id}/submissions`);
      setGradeModal(p => ({ ...p, submissions: res.data }));
    } catch { showToast('Could not save grade.','error'); }
    finally   { setGrading(false); }
  };

  return (
    <div style={{ animation:'fadeIn 0.25s ease' }}>
      {canManage && (
        <div style={{ display:'flex', justifyContent:'flex-end', marginBottom:'1.5rem' }}>
          <ActionButton onClick={openAdd}>+ New Assignment</ActionButton>
        </div>
      )}

      {loading ? (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(320px,1fr))', gap:'1.25rem' }}>
          {Array(4).fill(0).map((_,i) => <SkeletonCard key={i} />)}
        </div>
      ) : assignments.length === 0 ? (
        <div style={{ backgroundColor:'#fff', borderRadius: theme.radius.lg, border:`1px dashed ${theme.colors.border}` }}>
          <EmptyState
            icon="📝"
            title="No assignments yet"
            subtitle={canManage ? 'Create the first assignment for this course.' : 'No assignments have been posted yet.'}
            action={canManage ? <ActionButton onClick={openAdd}>+ New Assignment</ActionButton> : null}
          />
        </div>
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(320px,1fr))', gap:'1.25rem' }}>
          {assignments.map((a,i) => (
            <AssignmentCard
              key={a.id}
              assignment={a}
              canManage={canManage}
              onEdit={openEdit}
              onDelete={handleDelete}
              onViewSubmissions={openViewSubmissions}
              onSubmit={a => setSubmitModal({ open:true, assignment:a })}
              index={i}
            />
          ))}
        </div>
      )}

      {/* Create/edit form modal */}
      <Modal open={formModalOpen} onClose={() => setFormModalOpen(false)} title={editItem ? 'Edit Assignment' : 'New Assignment'}>
        {error && (
          <div style={{ backgroundColor: theme.colors.dangerSoft, border:'1px solid #fecaca', color: theme.colors.danger, padding:'0.7rem 1rem', borderRadius: theme.radius.md, marginBottom:'1.25rem', fontSize: theme.font.sm }}>
            {error}
          </div>
        )}
        <FormField label="Title" placeholder="e.g. Midterm Essay" value={form.title} onChange={e => setForm({...form, title: e.target.value})} autoFocus />
        <FormField label="Instructions" type="textarea" placeholder="Describe what students need to do…" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
        <FormField label="Due Date & Time" type="datetime-local" value={form.due_date} onChange={e => setForm({...form, due_date: e.target.value})} />
        <FormField label="Total Marks" type="number" placeholder="100" value={form.total_marks} onChange={e => setForm({...form, total_marks: e.target.value})} />
        <SelectField label="Submission Type" value={form.submission_type} onChange={e => setForm({...form, submission_type: e.target.value})}>
          <option value="text">📝 Text</option>
          <option value="file">📎 File (URL)</option>
        </SelectField>
        <div style={{ display:'flex', gap:'0.75rem', marginTop:'0.5rem' }}>
          <ActionButton fullWidth loading={saving} onClick={handleSubmitForm}>
            {editItem ? 'Save changes' : 'Create Assignment'}
          </ActionButton>
          <ActionButton fullWidth variant="ghost" onClick={() => setFormModalOpen(false)}>Cancel</ActionButton>
        </div>
      </Modal>

      {/* Student submit modal */}
      <SubmitModal
        open={submitModal.open}
        onClose={() => setSubmitModal({ open:false, assignment:null })}
        assignment={submitModal.assignment}
        onSubmit={handleSubmitAssignment}
        loading={submitting}
      />

      {/* Faculty grade modal */}
      <GradeModal
        open={gradeModal.open}
        onClose={() => setGradeModal({ open:false, assignment:null, submissions:[] })}
        submissions={gradeModal.submissions}
        assignment={gradeModal.assignment}
        onGrade={handleGrade}
        loading={grading}
      />
    </div>
  );
};

export default AssignmentsTab;