import React, { useEffect, useState } from 'react';
import API from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { theme } from '../../styles/theme';
import StatCard from '../../components/ui/StatCard';
import ActivityFeed from '../../components/ui/ActivityFeed';
import QuickAction from '../../components/ui/QuickAction';
import RecentTable from '../../components/ui/RecentTable';
import { SkeletonCard } from '../../components/SkeletonRow';

const shimmer = {
  background: 'linear-gradient(90deg,#f0f0f0 25%,#e8e8e8 50%,#f0f0f0 75%)',
  backgroundSize: '400px 100%',
  animation: 'shimmer 1.4s ease infinite',
  borderRadius: '8px',
};

const SectionCard = ({ title, action, children }) => (
  <div style={{
    backgroundColor: '#fff',
    borderRadius:    theme.radius.lg,
    border:          `1px solid ${theme.colors.border}`,
    boxShadow:       theme.shadow.md,
    overflow:        'hidden',
    animation:       'slideUp 0.35s ease both',
  }}>
    <div style={{
      display:        'flex',
      justifyContent: 'space-between',
      alignItems:     'center',
      padding:        '1.1rem 1.5rem',
      borderBottom:   `1px solid ${theme.colors.border}`,
      backgroundColor: '#fafbfc',
    }}>
      <div style={{ fontSize: theme.font.md, fontWeight:'700', color: theme.colors.text }}>
        {title}
      </div>
      {action}
    </div>
    <div style={{ padding:'0.25rem 1.5rem 1rem' }}>
      {children}
    </div>
  </div>
);

const Overview = ({ onNavigate }) => {
  const { user }    = useAuth();
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/stats')
      .then(res => setData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // Build activity feed from recent users + courses
  const buildActivity = (d) => {
    if (!d) return [];
    const items = [];
    d.recent_users.slice(0, 4).forEach(u => {
      items.push({
        type:    'joined',
        message: `${u.name} joined as ${u.role === 'teacher' ? 'faculty' : u.role}`,
        time:    new Date(u.created_at).toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' }),
      });
    });
    d.recent_courses.slice(0, 3).forEach(c => {
      items.push({
        type:    'created',
        message: `Course "${c.course_name}" was created`,
        time:    c.teacher_name ? `Assigned to ${c.teacher_name}` : 'No faculty assigned',
      });
    });
    return items.slice(0, 6);
  };

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const s = data?.stats;

  return (
    <div style={{ animation:'fadeIn 0.3s ease' }}>

      {/* Greeting banner */}
      <div style={{
        background:    `linear-gradient(135deg, ${theme.colors.navy} 0%, #312e81 100%)`,
        borderRadius:  theme.radius.xl,
        padding:       '2rem 2.5rem',
        marginBottom:  '2rem',
        color:         '#fff',
        display:       'flex',
        justifyContent:'space-between',
        alignItems:    'center',
        flexWrap:      'wrap',
        gap:           '1rem',
        boxShadow:     '0 4px 24px rgba(99,102,241,0.25)',
        animation:     'slideUp 0.4s ease both',
      }}>
        <div>
          <div style={{ fontSize: theme.font.xs, color:'rgba(255,255,255,0.55)', fontWeight:'700', textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:'0.4rem' }}>
            {greeting()}
          </div>
          <div style={{ fontSize:'1.6rem', fontWeight:'800', letterSpacing:'-0.03em', marginBottom:'0.35rem' }}>
            {user?.name} 👋
          </div>
          <div style={{ fontSize: theme.font.sm, color:'rgba(255,255,255,0.6)' }}>
            Here's what's happening in your university today.
          </div>
        </div>
        <div style={{
          display:         'flex',
          flexDirection:   'column',
          alignItems:      'flex-end',
          gap:             '0.25rem',
        }}>
          <div style={{ fontSize: theme.font.xs, color:'rgba(255,255,255,0.45)' }}>
            {new Date().toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric', year:'numeric' })}
          </div>
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.12)',
            border:          '1px solid rgba(255,255,255,0.18)',
            padding:         '0.35rem 0.9rem',
            borderRadius:    theme.radius.full,
            fontSize:        theme.font.xs,
            fontWeight:      '600',
            color:           '#fff',
          }}>
            🛡️ Administrator
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div style={{
        display:               'grid',
        gridTemplateColumns:   'repeat(auto-fill, minmax(200px, 1fr))',
        gap:                   '1.1rem',
        marginBottom:          '2rem',
      }}>
        {loading ? (
          Array(7).fill(0).map((_, i) => (
            <div key={i} style={{ height:'130px', borderRadius: theme.radius.lg, ...shimmer }} />
          ))
        ) : (
          <>
            <StatCard index={0} icon="👥" label="Total users"        value={s.total_users}       color="#6366f1" />
            <StatCard index={1} icon="🛡️" label="Admins"            value={s.total_admins}      color="#9d174d" />
            <StatCard index={2} icon="🎓" label="Faculty members"    value={s.total_faculty}     color="#4f46e5" />
            <StatCard index={3} icon="📖" label="Students"           value={s.total_students}    color="#16a34a" />
            <StatCard index={4} icon="📚" label="Courses"            value={s.total_courses}     color="#0369a1" />
            <StatCard index={5} icon="📋" label="Total enrollments"  value={s.total_enrollments} color="#b45309" />
            <StatCard index={6} icon="⚠️" label="Unassigned courses" value={s.unassigned_courses} color="#dc2626"
              sub={s.unassigned_courses > 0 ? 'Needs attention' : '✓ All good'}
            />
          </>
        )}
      </div>

      {/* Main grid — 3 columns */}
      <div style={{
        display:             'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap:                 '1.25rem',
        marginBottom:        '1.25rem',
      }}>

        {/* Recent users */}
        <SectionCard
          title="Recent users"
          action={
            <button onClick={() => onNavigate('admins')} style={{ fontSize: theme.font.xs, color: theme.colors.primary, background:'none', border:'none', cursor:'pointer', fontWeight:'600' }}>
              View all →
            </button>
          }
        >
          {loading
            ? Array(4).fill(0).map((_, i) => <div key={i} style={{ height:'44px', marginTop:'0.75rem', ...shimmer }} />)
            : <RecentTable rows={data?.recent_users || []} type="users" />
          }
        </SectionCard>

        {/* Recent courses */}
        <SectionCard
          title="Recent courses"
          action={
            <button onClick={() => onNavigate('courses')} style={{ fontSize: theme.font.xs, color: theme.colors.primary, background:'none', border:'none', cursor:'pointer', fontWeight:'600' }}>
              View all →
            </button>
          }
        >
          {loading
            ? Array(4).fill(0).map((_, i) => <div key={i} style={{ height:'44px', marginTop:'0.75rem', ...shimmer }} />)
            : <RecentTable rows={data?.recent_courses || []} type="courses" />
          }
        </SectionCard>

        {/* Top courses by enrollment */}
        <SectionCard title="Top enrolled courses">
          {loading
            ? Array(4).fill(0).map((_, i) => <div key={i} style={{ height:'44px', marginTop:'0.75rem', ...shimmer }} />)
            : <RecentTable rows={data?.top_courses || []} type="courses" />
          }
        </SectionCard>
      </div>

      {/* Bottom grid — 2 columns */}
      <div style={{ display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:'1.25rem' }}>

        {/* Activity feed */}
        <SectionCard title="Recent activity">
          {loading
            ? Array(5).fill(0).map((_, i) => <div key={i} style={{ height:'44px', marginTop:'0.75rem', ...shimmer }} />)
            : <ActivityFeed items={buildActivity(data)} />
          }
        </SectionCard>

        {/* Quick actions */}
        <SectionCard title="Quick actions">
          <div style={{ display:'flex', flexDirection:'column', gap:'0.6rem', paddingTop:'0.5rem' }}>
            <QuickAction index={0} icon="👤" label="Add user"    desc="Create admin, faculty, or student" color="#6366f1" onClick={() => onNavigate('admins')} />
            <QuickAction index={1} icon="🎓" label="Add faculty" desc="Register a new faculty member"     color="#4f46e5" onClick={() => onNavigate('faculty')} />
            <QuickAction index={2} icon="📖" label="Add student" desc="Enrol a new student"               color="#16a34a" onClick={() => onNavigate('students')} />
            <QuickAction index={3} icon="📚" label="Add course"  desc="Create and assign a course"        color="#0369a1" onClick={() => onNavigate('courses')} />
          </div>
        </SectionCard>
      </div>
    </div>
  );
};

export default Overview;