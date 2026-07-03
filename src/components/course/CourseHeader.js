import React from 'react';
import { theme } from '../../styles/theme';

const CourseHeader = ({ course, onBack, isStudent = false }) => (
  <div style={{
    background:   `linear-gradient(135deg, ${theme.colors.navy} 0%, #312e81 100%)`,
    borderRadius:  theme.radius.xl,
    padding:       '2rem 2.5rem',
    marginBottom:  '1.5rem',
    color:         '#fff',
    boxShadow:     '0 4px 24px rgba(99,102,241,0.2)',
    animation:     'slideUp 0.3s ease both',
  }}>
    <button
      onClick={onBack}
      style={{
        background:   'rgba(255,255,255,0.1)',
        border:       '1px solid rgba(255,255,255,0.2)',
        color:        'rgba(255,255,255,0.8)',
        borderRadius: theme.radius.full,
        padding:      '0.35rem 0.9rem',
        fontSize:     theme.font.xs,
        cursor:       'pointer',
        marginBottom: '1.25rem',
        display:      'inline-flex',
        alignItems:   'center',
        gap:          '0.35rem',
        transition:   'all 0.15s ease',
        fontWeight:   '600',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.18)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
    >
      ← Back to Courses
    </button>

    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
      <div>
        <div style={{ fontSize: '1.7rem', fontWeight: '800', letterSpacing: '-0.03em', marginBottom: '0.4rem', lineHeight: '1.2' }}>
          {course.course_name}
        </div>
        <div style={{ fontSize: theme.font.sm, color: 'rgba(255,255,255,0.65)', lineHeight: '1.6', maxWidth: '600px' }}>
          {course.description || 'No description provided.'}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', alignItems: 'flex-end' }}>
        <div style={{
          backgroundColor: 'rgba(255,255,255,0.12)',
          border:          '1px solid rgba(255,255,255,0.2)',
          borderRadius:    theme.radius.full,
          padding:         '0.3rem 0.85rem',
          fontSize:        theme.font.xs,
          fontWeight:      '600',
        }}>
          🎓 {course.teacher_name || 'No faculty assigned'}
        </div>

        {/* Enrollment count is only shown to admin/teacher.
            Students don't receive enrollment_count from the API at all. */}
        {!isStudent && course.enrollment_count !== undefined && (
          <div style={{ fontSize: theme.font.xs, color: 'rgba(255,255,255,0.45)' }}>
            {course.enrollment_count} students enrolled
          </div>
        )}
      </div>
    </div>
  </div>
);

export default CourseHeader;