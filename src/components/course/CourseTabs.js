import React from 'react';
import { theme } from '../../styles/theme';

const ALL_TABS = [
  { id: 'overview',    icon: '🏠', label: 'Overview'    },
  { id: 'materials',   icon: '📂', label: 'Materials'   },
  { id: 'assignments', icon: '📝', label: 'Assignments' },
  { id: 'students',    icon: '👥', label: 'Students'    }, // filtered out for students below
];

const CourseTabs = ({ active, onChange, counts = {}, isStudent = false }) => {
  // Students never see the Students tab — not even greyed out.
  // Hiding it server-side is enforced in CourseDetail (no fetch) and
  // in the enrollments route (authorize blocks student JWTs).
  const tabs = isStudent
    ? ALL_TABS.filter((t) => t.id !== 'students')
    : ALL_TABS;

  return (
    <div style={{
      display:         'flex',
      gap:             '0.25rem',
      backgroundColor: '#fff',
      borderRadius:    theme.radius.lg,
      padding:         '0.35rem',
      border:          `1px solid ${theme.colors.border}`,
      boxShadow:       theme.shadow.sm,
      flexWrap:        'wrap',
    }}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          style={{
            display:         'flex',
            alignItems:      'center',
            gap:             '0.4rem',
            padding:         '0.55rem 1.1rem',
            borderRadius:    theme.radius.md,
            border:          'none',
            cursor:          'pointer',
            fontSize:        theme.font.sm,
            fontWeight:      active === tab.id ? '700' : '500',
            color:           active === tab.id ? theme.colors.primary : theme.colors.textMuted,
            backgroundColor: active === tab.id ? theme.colors.primarySoft : 'transparent',
            transition:      'all 0.15s ease',
            whiteSpace:      'nowrap',
          }}
          onMouseEnter={(e) => {
            if (active !== tab.id) {
              e.currentTarget.style.backgroundColor = theme.colors.bg;
              e.currentTarget.style.color = theme.colors.text;
            }
          }}
          onMouseLeave={(e) => {
            if (active !== tab.id) {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = theme.colors.textMuted;
            }
          }}
        >
          <span>{tab.icon}</span>
          {tab.label}
          {counts[tab.id] !== undefined && (
            <span style={{
              backgroundColor: active === tab.id ? theme.colors.primary : '#e2e8f0',
              color:           active === tab.id ? '#fff' : theme.colors.textMuted,
              borderRadius:    theme.radius.full,
              fontSize:        '0.68rem',
              fontWeight:      '700',
              padding:         '0.05rem 0.45rem',
              minWidth:        '18px',
              textAlign:       'center',
            }}>
              {counts[tab.id]}
            </span>
          )}
        </button>
      ))}
    </div>
  );
};

export default CourseTabs;