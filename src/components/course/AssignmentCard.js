import React from 'react';
import { theme } from '../../styles/theme';
import ActionButton from '../ActionButton';

const statusConfig = {
  pending:   { bg:'#f1f5f9', color:'#475569',  label:'Pending'   },
  submitted: { bg:'#eff6ff', color:'#2563eb',  label:'Submitted' },
  late:      { bg:'#fff7ed', color:'#ea580c',  label:'Late'      },
  graded:    { bg:'#f0fdf4', color:'#16a34a',  label:'Graded'    },
};

const AssignmentCard = ({ assignment, canManage, onEdit, onDelete, onViewSubmissions, onSubmit, index=0 }) => {
  const due      = new Date(assignment.due_date);
  const now      = new Date();
  const isPast   = now > due;
  const daysLeft = Math.ceil((due - now) / (1000*60*60*24));
  const subStatus = assignment.submission_status || 'pending';
  const scfg     = statusConfig[subStatus] || statusConfig.pending;

  const dueColor = isPast ? theme.colors.danger :
                   daysLeft <= 2 ? '#ea580c' : theme.colors.textMuted;

  return (
    <div style={{
      backgroundColor: '#fff',
      borderRadius:    theme.radius.lg,
      border:          `1px solid ${theme.colors.border}`,
      boxShadow:       theme.shadow.md,
      overflow:        'hidden',
      transition:      'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
      animation:       'slideUp 0.3s ease both',
      animationDelay:  `${Math.min(index,8)*0.04}s`,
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
      {/* Top accent bar */}
      <div style={{
        height:          '4px',
        background:      isPast
          ? `linear-gradient(90deg, ${theme.colors.danger}, #f87171)`
          : `linear-gradient(90deg, ${theme.colors.primary}, #818cf8)`,
      }} />

      <div style={{ padding:'1.5rem' }}>
        {/* Header */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:'0.5rem', marginBottom:'0.75rem' }}>
          <div style={{ fontSize: theme.font.lg, fontWeight:'800', color: theme.colors.text, lineHeight:'1.3', flex:1 }}>
            {assignment.title}
          </div>
          {!canManage && (
            <span style={{
              backgroundColor: scfg.bg,
              color:           scfg.color,
              padding:         '0.2rem 0.65rem',
              borderRadius:    theme.radius.full,
              fontSize:        theme.font.xs,
              fontWeight:      '700',
              flexShrink:      0,
            }}>
              {scfg.label}
            </span>
          )}
        </div>

        {assignment.description && (
          <div style={{ fontSize: theme.font.sm, color: theme.colors.textMuted, lineHeight:'1.6', marginBottom:'1rem' }}>
            {assignment.description}
          </div>
        )}

        {/* Meta row */}
        <div style={{ display:'flex', gap:'1.25rem', flexWrap:'wrap', marginBottom:'1.1rem' }}>
          <div>
            <div style={{ fontSize: theme.font.xs, color: theme.colors.textLight, fontWeight:'700', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:'0.15rem' }}>Due Date</div>
            <div style={{ fontSize: theme.font.sm, fontWeight:'600', color: dueColor }}>
              {due.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}
              {!isPast && daysLeft <= 7 && (
                <span style={{ marginLeft:'0.4rem', fontSize: theme.font.xs, opacity:0.8 }}>
                  ({daysLeft}d left)
                </span>
              )}
              {isPast && <span style={{ marginLeft:'0.4rem', fontSize: theme.font.xs }}>· Overdue</span>}
            </div>
          </div>
          <div>
            <div style={{ fontSize: theme.font.xs, color: theme.colors.textLight, fontWeight:'700', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:'0.15rem' }}>Total Marks</div>
            <div style={{ fontSize: theme.font.sm, fontWeight:'600', color: theme.colors.text }}>
              {assignment.total_marks} pts
              {assignment.marks != null && (
                <span style={{ color: theme.colors.success, marginLeft:'0.35rem' }}>
                  · {assignment.marks} earned
                </span>
              )}
            </div>
          </div>
          <div>
            <div style={{ fontSize: theme.font.xs, color: theme.colors.textLight, fontWeight:'700', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:'0.15rem' }}>Type</div>
            <div style={{ fontSize: theme.font.sm, fontWeight:'600', color: theme.colors.text, textTransform:'capitalize' }}>
              {assignment.submission_type}
            </div>
          </div>
        </div>

        {/* Feedback */}
        {!canManage && assignment.feedback && (
          <div style={{ backgroundColor: theme.colors.successSoft, border:`1px solid #bbf7d0`, borderRadius: theme.radius.md, padding:'0.75rem 1rem', marginBottom:'1rem', fontSize: theme.font.sm, color:'#14532d', lineHeight:'1.5' }}>
            <strong>Feedback:</strong> {assignment.feedback}
          </div>
        )}

        {/* Actions */}
        <div style={{ display:'flex', gap:'0.5rem', flexWrap:'wrap' }}>
          {canManage ? (
            <>
              <ActionButton variant="info"   style={{ fontSize: theme.font.sm, padding:'0.45rem 0.9rem' }} onClick={() => onViewSubmissions(assignment)}>
                📋 Submissions
              </ActionButton>
              <ActionButton variant="ghost"  style={{ fontSize: theme.font.sm, padding:'0.45rem 0.9rem' }} onClick={() => onEdit(assignment)}>
                ✏️ Edit
              </ActionButton>
              <ActionButton variant="danger" style={{ fontSize: theme.font.sm, padding:'0.45rem 0.9rem' }} onClick={() => onDelete(assignment.id)}>
                🗑 Delete
              </ActionButton>
            </>
          ) : (
            <ActionButton
              fullWidth
              variant={subStatus === 'graded' ? 'ghost' : 'primary'}
              disabled={subStatus === 'graded'}
              style={{ fontSize: theme.font.sm }}
              onClick={() => onSubmit(assignment)}
            >
              {subStatus === 'graded'  ? '✅ Graded'    :
               subStatus === 'submitted' || subStatus === 'late' ? '✏️ Edit Submission' :
               '📤 Submit Assignment'}
            </ActionButton>
          )}
        </div>
      </div>
    </div>
  );
};

export default AssignmentCard;