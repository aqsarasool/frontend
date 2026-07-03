import React from 'react';
import { theme } from '../../styles/theme';

const InfoBlock = ({ icon, label, value }) => (
  <div style={{
    backgroundColor: '#fff',
    borderRadius:    theme.radius.lg,
    border:          `1px solid ${theme.colors.border}`,
    padding:         '1.25rem 1.5rem',
    boxShadow:       theme.shadow.sm,
  }}>
    <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{icon}</div>
    <div style={{ fontSize: theme.font.xs, color: theme.colors.textLight, fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.2rem' }}>
      {label}
    </div>
    <div style={{ fontSize: theme.font.lg, fontWeight: '800', color: theme.colors.text }}>
      {value}
    </div>
  </div>
);

// isStudent: when true, the students prop will be null and the enrollment
// count block is hidden entirely — not just zeroed out.
const CourseOverviewTab = ({ course, materials, assignments, students, isStudent = false }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', animation: 'fadeIn 0.25s ease' }}>

    {/* Stats row */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem' }}>
      {/* Students enrolled — hidden for student role */}
      {!isStudent && (
        <InfoBlock
          icon="👥"
          label="Students Enrolled"
          value={students?.length ?? course.enrollment_count ?? 0}
        />
      )}
      <InfoBlock icon="📂" label="Materials"   value={materials?.length ?? 0} />
      <InfoBlock icon="📝" label="Assignments" value={assignments?.length ?? 0} />
      <InfoBlock icon="🎓" label="Faculty"     value={course.teacher_name || 'Unassigned'} />
    </div>

    {/* About section */}
    {course.description && (
      <div style={{
        backgroundColor: '#fff',
        borderRadius:    theme.radius.lg,
        border:          `1px solid ${theme.colors.border}`,
        padding:         '1.5rem',
        boxShadow:       theme.shadow.sm,
      }}>
        <div style={{ fontSize: theme.font.md, fontWeight: '700', color: theme.colors.text, marginBottom: '0.75rem' }}>
          About this course
        </div>
        <div style={{ fontSize: theme.font.sm, color: theme.colors.textMuted, lineHeight: '1.75' }}>
          {course.description}
        </div>
      </div>
    )}

    {/* Recent materials */}
    {materials?.length > 0 && (
      <div style={{
        backgroundColor: '#fff',
        borderRadius:    theme.radius.lg,
        border:          `1px solid ${theme.colors.border}`,
        padding:         '1.5rem',
        boxShadow:       theme.shadow.sm,
      }}>
        <div style={{ fontSize: theme.font.md, fontWeight: '700', color: theme.colors.text, marginBottom: '1rem' }}>
          📂 Recent Materials
        </div>
        {materials.slice(0, 3).map((m, i) => (
          <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.6rem 0', borderBottom: i < 2 ? `1px solid ${theme.colors.border}` : 'none' }}>
            <span style={{ fontSize: '1rem' }}>
              {{ pdf: '📄', document: '📝', presentation: '📊', video: '🎬', notes: '📓', link: '🔗' }[m.material_type] ?? '📄'}
            </span>
            <div>
              <div style={{ fontSize: theme.font.sm, fontWeight: '600', color: theme.colors.text }}>{m.title}</div>
              <div style={{ fontSize: theme.font.xs, color: theme.colors.textLight }}>{new Date(m.created_at).toLocaleDateString()}</div>
            </div>
          </div>
        ))}
      </div>
    )}

    {/* Upcoming assignments */}
    {assignments?.length > 0 && (
      <div style={{
        backgroundColor: '#fff',
        borderRadius:    theme.radius.lg,
        border:          `1px solid ${theme.colors.border}`,
        padding:         '1.5rem',
        boxShadow:       theme.shadow.sm,
      }}>
        <div style={{ fontSize: theme.font.md, fontWeight: '700', color: theme.colors.text, marginBottom: '1rem' }}>
          📝 Upcoming Assignments
        </div>
        {assignments.slice(0, 3).map((a, i) => {
          const due  = new Date(a.due_date);
          const past = new Date() > due;
          return (
            <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.6rem 0', borderBottom: i < 2 ? `1px solid ${theme.colors.border}` : 'none' }}>
              <span style={{ fontSize: '1rem' }}>📝</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: theme.font.sm, fontWeight: '600', color: theme.colors.text }}>{a.title}</div>
                <div style={{ fontSize: theme.font.xs, color: past ? theme.colors.danger : theme.colors.textLight }}>
                  Due {due.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </div>
              </div>
              <div style={{ fontSize: theme.font.xs, color: theme.colors.textMuted, fontWeight: '600' }}>
                {a.total_marks} pts
              </div>
            </div>
          );
        })}
      </div>
    )}
  </div>
);

export default CourseOverviewTab;