import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import API from '../../api/axios';
import CourseDetail from '../course/CourseDetail';
import { theme } from '../../styles/theme';
import { SkeletonCard } from '../../components/SkeletonRow';
import EmptyState from '../../components/ui/EmptyState';
import ActionButton from '../../components/ActionButton';
import AIChatWidget from '../../components/AIChatWidget';

const TeacherDashboard = () => {
  const [courses, setCourses]             = useState([]);
  const [loading, setLoading]             = useState(true);
  const [selectedCourse, setSelectedCourse] = useState(null);

  useEffect(() => {
    API.get('/courses')
      .then(res => setCourses(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (selectedCourse) {
    return (
      <div style={{ minHeight:'100vh', backgroundColor: theme.colors.bg }}>
        <Navbar />
        <div style={{ padding:'2rem' }}>
          <CourseDetail course={selectedCourse} onBack={() => setSelectedCourse(null)} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight:'100vh', backgroundColor: theme.colors.bg }}>
      <Navbar />
      <div style={{ padding:'2rem' }}>
        <div style={{ marginBottom:'1.5rem' }}>
          <h1 style={{ fontSize: theme.font.xxl, fontWeight:'800', color: theme.colors.text, letterSpacing:'-0.03em', marginBottom:'0.3rem' }}>
            My Courses
          </h1>
          <div style={{ fontSize: theme.font.sm, color: theme.colors.textMuted }}>
            Manage materials, assignments and students
          </div>
        </div>

        <AIChatWidget title="Faculty AI Assistant" />

        {loading ? (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:'1.25rem' }}>
            {Array(4).fill(0).map((_,i) => <SkeletonCard key={i} />)}
          </div>
        ) : courses.length === 0 ? (
          <EmptyState icon="📚" title="No courses assigned" subtitle="Contact the admin to get assigned to a course." />
        ) : (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:'1.25rem' }}>
            {courses.map((c,i) => (
              <div key={c.id} style={{
                backgroundColor: '#fff',
                borderRadius:    theme.radius.lg,
                border:          `1px solid ${theme.colors.border}`,
                boxShadow:       theme.shadow.md,
                padding:         '1.5rem',
                display:         'flex',
                flexDirection:   'column',
                gap:             '0.85rem',
                animation:       'slideUp 0.3s ease both',
                animationDelay:  `${i*0.05}s`,
                transition:      'transform 0.2s, box-shadow 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow=theme.shadow.lg; e.currentTarget.style.borderColor=theme.colors.primary; }}
              onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow=theme.shadow.md; e.currentTarget.style.borderColor=theme.colors.border; }}
              >
                <div style={{ fontSize: theme.font.lg, fontWeight:'800', color: theme.colors.text }}>{c.course_name}</div>
                <div style={{ fontSize: theme.font.sm, color: theme.colors.textMuted, lineHeight:'1.55', flex:1 }}>{c.description || 'No description.'}</div>
                <div style={{ fontSize: theme.font.xs, color: theme.colors.textLight }}>
                  👥 {c.enrollment_count ?? 0} students
                </div>
                <ActionButton fullWidth onClick={() => setSelectedCourse(c)}>📖 Open Course</ActionButton>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherDashboard;