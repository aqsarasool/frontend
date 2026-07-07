import React from 'react';
import { theme } from '../../styles/theme';

const OnboardingQueue = ({ employees = [], onDecision, loading = false }) => {
  const pendingEmployees = employees.filter((employee) => !['approved', 'rejected'].includes(employee.onboardingStatus || 'pending'));

  return (
    <div style={{ display: 'grid', gap: '0.9rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <div>
          <h3 style={{ margin: 0, color: theme.colors.navy }}>Onboarding queue</h3>
          <p style={{ margin: '0.3rem 0 0', color: theme.colors.textMuted }}>Review each new employee and make a decision.</p>
        </div>
        <div style={{ padding: '0.45rem 0.75rem', borderRadius: theme.radius.full, background: theme.colors.primarySoft, color: theme.colors.primaryDark, fontWeight: 700 }}>
          {pendingEmployees.length} pending
        </div>
      </div>

      {loading ? (
        <div style={{ padding: '1rem', borderRadius: theme.radius.md, background: theme.colors.bg, color: theme.colors.textMuted }}>Loading onboarding requests...</div>
      ) : pendingEmployees.length === 0 ? (
        <div style={{ padding: '1rem', borderRadius: theme.radius.md, background: theme.colors.bg, color: theme.colors.textMuted }}>No onboarding requests to review.</div>
      ) : (
        pendingEmployees.map((employee) => (
          <div key={employee.id} style={{ border: `1px solid ${theme.colors.border}`, borderRadius: theme.radius.lg, padding: '1rem', background: '#fff', boxShadow: theme.shadow.sm }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontWeight: 700, color: theme.colors.text }}>{employee.fullName || `${employee.firstName || ''} ${employee.lastName || ''}`.trim()}</div>
                <div style={{ color: theme.colors.textMuted, marginTop: '0.2rem' }}>{employee.email}</div>
                <div style={{ color: theme.colors.textMuted, marginTop: '0.2rem' }}>Role: {employee.role || 'employee'} • Department: {employee.departmentName || '—'}</div>
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <button style={{ border: 'none', background: '#16a34a', color: '#fff', padding: '0.6rem 0.9rem', borderRadius: theme.radius.md, cursor: 'pointer' }} onClick={() => onDecision(employee.id, 'approve')}>
                  Approve
                </button>
                <button style={{ border: 'none', background: '#dc2626', color: '#fff', padding: '0.6rem 0.9rem', borderRadius: theme.radius.md, cursor: 'pointer' }} onClick={() => onDecision(employee.id, 'reject')}>
                  Not approve
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default OnboardingQueue;
