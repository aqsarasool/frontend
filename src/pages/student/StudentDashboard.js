import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import API from '../../api/axios';
import { useToast } from '../../context/ToastContext';
import ActionButton from '../../components/ActionButton';
import AIChatWidget from '../../components/AIChatWidget';
import { SkeletonCard } from '../../components/SkeletonRow';
import CourseDetail from '../course/CourseDetail';
import { theme } from '../../styles/theme';

const s = {
  container:   { minHeight:'100vh', backgroundColor:'#f4f5f9' },
  tabs:        { display:'flex', gap:'0', padding:'0 2rem', backgroundColor:'#fff', borderBottom:'1px solid #f0f0f0', boxShadow:'0 1px 3px rgba(0,0,0,0.04)' },
  tab:         { padding:'1rem 1.5rem', border:'none', background:'none', fontSize:'0.9rem', fontWeight:'600', color:'#aaa', borderBottom:'3px solid transparent', marginBottom:'-1px', cursor:'pointer', transition:'color 0.2s, border-color 0.2s', letterSpacing:'0.01em' },
  activeTab:   { color:'#e94560', borderBottomColor:'#e94560' },
  content:     { padding:'2rem' },
  title:       { fontSize:'1.3rem', fontWeight:'700', color:'#1a1a2e', marginBottom:'1.5rem', letterSpacing:'-0.02em' },
  grid:        { display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))', gap:'1.25rem' },
  card:        { backgroundColor:'#fff', borderRadius:'14px', padding:'1.4rem', boxShadow:'0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)', transition:'transform 0.2s ease, box-shadow 0.2s ease', animation:'slideUp 0.3s ease both', display:'flex', flexDirection:'column', gap:'0.5rem' },
  cardEnrolled:{ outline:'2px solid #22c55e', outlineOffset:'0', animation:'popIn 0.35s cubic-bezier(0.34,1.56,0.64,1) both' },
  cardTitle:   { fontSize:'1rem', fontWeight:'700', color:'#1a1a2e', lineHeight:'1.3' },
  cardDesc:    { fontSize:'0.88rem', color:'#777', lineHeight:'1.55', minHeight:'36px', flex:1 },
  cardMeta:    { fontSize:'0.82rem', color:'#aaa' },
  enrolledTag: { display:'inline-flex', alignItems:'center', gap:'0.35rem', padding:'0.2rem 0.6rem', backgroundColor:'#f0fdf4', color:'#16a34a', borderRadius:'20px', fontSize:'0.75rem', fontWeight:'700' },
  enrolledBtn: { width:'100%', padding:'0.6rem', backgroundColor:'#f0fdf4', color:'#16a34a', border:'1px solid #bbf7d0', borderRadius:'8px', fontWeight:'600', fontSize:'0.88rem', cursor:'default', textAlign:'center' },
  dateTag:     { fontSize:'0.78rem', color:'#bbb' },
  empty:       { color:'#bbb', fontSize:'0.95rem', padding:'1rem 0', gridColumn:'1/-1' },
};

const StudentDashboard = () => {
  const [activeTab, setActiveTab]           = useState('all');
  const [allCourses, setAllCourses]         = useState([]);
  const [myCourses, setMyCourses]           = useState([]);
  const [enrolledIds, setEnrolledIds]       = useState(new Set());
  const [loadingAll, setLoadingAll]         = useState(true);
  const [loadingMy, setLoadingMy]           = useState(true);
  const [enrolling, setEnrolling]           = useState(null);
  const [justEnrolled, setJustEnrolled]     = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const { showToast }                       = useToast();

  const fetchAll = async () => {
    try {
      const res = await API.get('/courses');
      setAllCourses(res.data);
    } catch {}
    finally { setLoadingAll(false); }
  };

  const fetchMyCourses = async () => {
    try {
      const res = await API.get('/enrollments/my-courses');
      setMyCourses(res.data);
      setEnrolledIds(new Set(res.data.map(c => c.id)));
    } catch {}
    finally { setLoadingMy(false); }
  };

  useEffect(() => { fetchAll(); fetchMyCourses(); }, []);

  const handleEnroll = async (courseId, courseName) => {
    setEnrolling(courseId);
    try {
      await API.post('/enrollments', { course_id: courseId });
      await fetchMyCourses();
      setJustEnrolled(courseId);
      setTimeout(() => setJustEnrolled(null), 2000);
      showToast(`Enrolled in ${courseName}.`, 'success');
    } catch (err) {
      showToast(err.response?.data?.message || 'Enrollment failed.', 'error');
    } finally {
      setEnrolling(null);
    }
  };

  // ── Course detail view ───────────────────────────────────────────────────────
  // Placed AFTER all hooks — this is the correct position
  if (selectedCourse) {
    return (
      <div style={{ minHeight:'100vh', backgroundColor: theme.colors.bg }}>
        <Navbar />
        <div style={{ padding:'2rem' }}>
          <CourseDetail
            course={selectedCourse}
            onBack={() => setSelectedCourse(null)}
          />
        </div>
      </div>
    );
  }

  const myCount = myCourses.length;

  // ── Main dashboard ───────────────────────────────────────────────────────────
  return (
    <div style={s.container}>
      <Navbar />
      <style>{`
        .course-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 28px rgba(0,0,0,0.10) !important;
        }
      `}</style>

      {/* Tabs */}
      <div style={s.tabs}>
        <button
          style={{ ...s.tab, ...(activeTab === 'all' ? s.activeTab : {}) }}
          onClick={() => setActiveTab('all')}
        >
          All Courses
        </button>
        <button
          style={{ ...s.tab, ...(activeTab === 'my' ? s.activeTab : {}) }}
          onClick={() => setActiveTab('my')}
        >
          My Courses
          {myCount > 0 && (
            <span style={{
              marginLeft:      '0.4rem',
              backgroundColor: '#e94560',
              color:           '#fff',
              borderRadius:    '10px',
              padding:         '0.05rem 0.5rem',
              fontSize:        '0.7rem',
            }}>
              {myCount}
            </span>
          )}
        </button>
      </div>

      <div style={s.content}>

        {/* ── All Courses tab ─────────────────────────────────────────────── */}
        {activeTab === 'all' && (
          <>
            <h2 style={s.title}>Available Courses</h2>
            <div style={s.grid}>
              {loadingAll
                ? Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)
                : allCourses.map((c, i) => (
                  <div
                    key={c.id}
                    className="course-card"
                    style={{
                      ...s.card,
                      ...(justEnrolled === c.id ? s.cardEnrolled : {}),
                      animationDelay: `${Math.min(i, 5) * 0.05}s`,
                    }}
                  >
                    <div style={s.cardTitle}>{c.course_name}</div>
                    <div style={s.cardDesc}>{c.description || 'No description provided.'}</div>
                    <div style={s.cardMeta}>👨‍🏫 {c.teacher_name || 'TBA'}</div>

                    {enrolledIds.has(c.id) ? (
                      <>
                        <div style={s.enrolledBtn}>✅ Enrolled</div>
                        {/* Open course button — only for enrolled courses */}
                        <ActionButton
                          fullWidth
                          variant="ghost"
                          style={{ fontSize:'0.88rem', marginTop:'0.35rem' }}
                          onClick={() => setSelectedCourse(c)}
                        >
                          📖 Open Course
                        </ActionButton>
                      </>
                    ) : (
                      <ActionButton
                        fullWidth
                        loading={enrolling === c.id}
                        onClick={() => handleEnroll(c.id, c.course_name)}
                        style={{ fontSize:'0.88rem' }}
                      >
                        {enrolling === c.id ? 'Enrolling…' : 'Enroll Now'}
                      </ActionButton>
                    )}
                  </div>
                ))
              }
              {!loadingAll && allCourses.length === 0 && (
                <p style={s.empty}>No courses available yet.</p>
              )}
            </div>
          </>
        )}

        <AIChatWidget title="Student AI Assistant" />

        {/* ── My Courses tab ──────────────────────────────────────────────── */}
        {activeTab === 'my' && (
          <>
            <h2 style={s.title}>My Enrolled Courses</h2>
            <div style={s.grid}>
              {loadingMy
                ? Array(3).fill(0).map((_, i) => <SkeletonCard key={i} />)
                : myCourses.map((c, i) => (
                  <div
                    key={c.id}
                    className="course-card"
                    style={{
                      ...s.card,
                      animationDelay: `${Math.min(i, 5) * 0.05}s`,
                    }}
                  >
                    <div style={s.enrolledTag}>✅ Enrolled</div>
                    <div style={s.cardTitle}>{c.course_name}</div>
                    <div style={s.cardDesc}>{c.description || 'No description provided.'}</div>
                    <div style={s.cardMeta}>👨‍🏫 {c.teacher_name || 'TBA'}</div>
                    <div style={s.dateTag}>
                      Joined {new Date(c.enrolled_at).toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' })}
                    </div>
                    {/* Open Course button — inside the map, c is in scope */}
                    <ActionButton
                      fullWidth
                      style={{ fontSize:'0.88rem', marginTop:'0.35rem' }}
                      onClick={() => setSelectedCourse(c)}
                    >
                      📖 Open Course
                    </ActionButton>
                  </div>
                ))
              }
              {!loadingMy && myCourses.length === 0 && (
                <p style={s.empty}>No enrollments yet — browse All Courses to get started.</p>
              )}
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default StudentDashboard;