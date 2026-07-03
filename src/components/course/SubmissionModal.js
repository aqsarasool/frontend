import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import ActionButton from '../ActionButton';
import FormField from '../FormField';
import { theme } from '../../styles/theme';

const statusConfig = {
  pending:   { bg:'#f1f5f9', color:'#475569' },
  submitted: { bg:'#eff6ff', color:'#2563eb' },
  late:      { bg:'#fff7ed', color:'#ea580c' },
  graded:    { bg:'#f0fdf4', color:'#16a34a' },
};

// Student submit modal
export const SubmitModal = ({ open, onClose, assignment, onSubmit, loading }) => {
  const [text, setText]     = useState('');
  const [fileUrl, setFileUrl] = useState('');

  useEffect(() => {
    if (open) { setText(''); setFileUrl(''); }
  }, [open]);

  if (!assignment) return null;

  return (
    <Modal open={open} onClose={onClose} title={`Submit — ${assignment.title}`}>
      <div style={{
        backgroundColor: theme.colors.bg,
        borderRadius:    theme.radius.md,
        padding:         '0.85rem 1rem',
        marginBottom:    '1.25rem',
        fontSize:        theme.font.sm,
        color:           theme.colors.textMuted,
        display:         'flex',
        gap:             '1rem',
        flexWrap:        'wrap',
      }}>
        <span>📅 Due: <strong>{new Date(assignment.due_date).toLocaleDateString()}</strong></span>
        <span>🏆 Marks: <strong>{assignment.total_marks} pts</strong></span>
        <span>📋 Type: <strong style={{ textTransform:'capitalize' }}>{assignment.submission_type}</strong></span>
      </div>

      {assignment.submission_type === 'text' ? (
        <FormField
          label="Your answer"
          type="textarea"
          placeholder="Write your submission here…"
          value={text}
          onChange={e => setText(e.target.value)}
          style={{ marginBottom:'1rem' }}
        />
      ) : (
        <FormField
          label="File URL"
          placeholder="Paste your Google Drive / Dropbox link…"
          value={fileUrl}
          onChange={e => setFileUrl(e.target.value)}
        />
      )}

      <div style={{ display:'flex', gap:'0.75rem', marginTop:'1rem' }}>
        <ActionButton fullWidth loading={loading} onClick={() => onSubmit({ submission_text: text, file_url: fileUrl })}>
          📤 Submit
        </ActionButton>
        <ActionButton fullWidth variant="ghost" onClick={onClose}>Cancel</ActionButton>
      </div>
    </Modal>
  );
};

// Faculty grade modal
export const GradeModal = ({ open, onClose, submissions, assignment, onGrade, loading }) => {
  const [selected, setSelected] = useState(null);
  const [marks, setMarks]       = useState('');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (selected) {
      setMarks(selected.marks ?? '');
      setFeedback(selected.feedback ?? '');
    }
  }, [selected]);

  if (!assignment) return null;

  const scfg = s => statusConfig[s] || statusConfig.pending;

  return (
    <Modal open={open} onClose={() => { onClose(); setSelected(null); }} title={`Submissions — ${assignment.title}`} width="600px">
      {!selected ? (
        <>
          <div style={{ fontSize: theme.font.sm, color: theme.colors.textMuted, marginBottom:'1rem' }}>
            {submissions.length} submission{submissions.length !== 1 ? 's' : ''}
          </div>
          {submissions.length === 0 ? (
            <div style={{ textAlign:'center', padding:'2rem', color: theme.colors.textLight }}>
              No submissions yet.
            </div>
          ) : (
            <div style={{ display:'flex', flexDirection:'column', gap:'0.6rem' }}>
              {submissions.map(s => (
                <div key={s.id} style={{
                  display:         'flex',
                  alignItems:      'center',
                  gap:             '0.85rem',
                  padding:         '0.85rem 1rem',
                  backgroundColor: theme.colors.bg,
                  borderRadius:    theme.radius.md,
                  border:          `1px solid ${theme.colors.border}`,
                  cursor:          'pointer',
                  transition:      'border-color 0.15s ease',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = theme.colors.primary}
                onMouseLeave={e => e.currentTarget.style.borderColor = theme.colors.border}
                onClick={() => setSelected(s)}
                >
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize: theme.font.sm, fontWeight:'600', color: theme.colors.text }}>{s.student_name}</div>
                    <div style={{ fontSize: theme.font.xs, color: theme.colors.textMuted }}>{s.student_email}</div>
                  </div>
                  <div style={{ fontSize: theme.font.xs, color: theme.colors.textLight }}>
                    {new Date(s.submitted_at).toLocaleDateString()}
                  </div>
                  <span style={{
                    backgroundColor: scfg(s.status).bg,
                    color:           scfg(s.status).color,
                    padding:         '0.18rem 0.6rem',
                    borderRadius:    theme.radius.full,
                    fontSize:        theme.font.xs,
                    fontWeight:      '700',
                    textTransform:   'capitalize',
                    flexShrink:      0,
                  }}>
                    {s.status}
                  </span>
                  {s.marks != null && (
                    <span style={{ fontSize: theme.font.sm, fontWeight:'700', color: theme.colors.success, flexShrink:0 }}>
                      {s.marks}/{assignment.total_marks}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      ) : (
        <>
          <button
            onClick={() => setSelected(null)}
            style={{ background:'none', border:'none', cursor:'pointer', color: theme.colors.primary, fontSize: theme.font.sm, fontWeight:'600', marginBottom:'1rem', padding:0 }}
          >
            ← Back to list
          </button>
          <div style={{ backgroundColor: theme.colors.bg, borderRadius: theme.radius.md, padding:'1rem', marginBottom:'1.25rem' }}>
            <div style={{ fontSize: theme.font.sm, fontWeight:'700', color: theme.colors.text, marginBottom:'0.5rem' }}>
              {selected.student_name}'s submission
            </div>
            {selected.submission_text ? (
              <div style={{ fontSize: theme.font.sm, color: theme.colors.textMuted, lineHeight:'1.6', whiteSpace:'pre-wrap' }}>
                {selected.submission_text}
              </div>
            ) : selected.file_url ? (
              <a href={selected.file_url} target="_blank" rel="noreferrer" style={{ color: theme.colors.primary, fontSize: theme.font.sm, fontWeight:'600' }}>
                Open submitted file →
              </a>
            ) : (
              <div style={{ color: theme.colors.textLight, fontSize: theme.font.sm }}>No content submitted.</div>
            )}
          </div>
          <FormField
            label={`Marks (out of ${assignment.total_marks})`}
            type="number"
            placeholder="e.g. 85"
            value={marks}
            onChange={e => setMarks(e.target.value)}
          />
          <FormField
            label="Feedback (optional)"
            type="textarea"
            placeholder="Write feedback for the student…"
            value={feedback}
            onChange={e => setFeedback(e.target.value)}
          />
          <div style={{ display:'flex', gap:'0.75rem', marginTop:'1rem' }}>
            <ActionButton fullWidth loading={loading} onClick={() => onGrade(selected.id, { marks: Number(marks), feedback })}>
              ✅ Save Grade
            </ActionButton>
            <ActionButton fullWidth variant="ghost" onClick={() => setSelected(null)}>Cancel</ActionButton>
          </div>
        </>
      )}
    </Modal>
  );
};