import React, { useEffect, useState } from 'react';
import API from '../../api/axios';
import { theme } from '../../styles/theme';
import SearchBar from '../../components/ui/SearchBar';
import EmptyState from '../../components/ui/EmptyState';
import { SkeletonCard } from '../../components/SkeletonRow';

const StudentsTab = ({ courseId }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');

  useEffect(() => {
    API.get(`/enrollments/course/${courseId}`)
      .then(res => setStudents(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [courseId]);

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  const palettes = [
    ['#eef2ff','#6366f1'],['#f0fdf4','#22c55e'],['#fff7ed','#f97316'],
    ['#fdf2f8','#ec4899'],['#eff6ff','#3b82f6'],
  ];

  return (
    <div style={{ animation:'fadeIn 0.25s ease' }}>
      <div style={{ display:'flex', gap:'0.75rem', alignItems:'center', marginBottom:'1.5rem' }}>
        <SearchBar value={search} onChange={setSearch} placeholder="Search students…" />
        <div style={{ fontSize: theme.font.sm, color: theme.colors.textMuted, fontWeight:'500', whiteSpace:'nowrap' }}>
          {students.length} enrolled
        </div>
      </div>

      {loading ? (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:'1rem' }}>
          {Array(6).fill(0).map((_,i) => <SkeletonCard key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ backgroundColor:'#fff', borderRadius: theme.radius.lg, border:`1px dashed ${theme.colors.border}` }}>
          <EmptyState icon="👥" title={search ? 'No results' : 'No students enrolled'} subtitle={search ? `Nobody matches "${search}"` : 'Students who enroll will appear here.'} />
        </div>
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:'1rem' }}>
          {filtered.map((s,i) => {
            const initials  = s.name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
            const [bg, fg]  = palettes[s.id % palettes.length];
            return (
              <div key={s.id} style={{
                backgroundColor: '#fff',
                borderRadius:    theme.radius.lg,
                border:          `1px solid ${theme.colors.border}`,
                boxShadow:       theme.shadow.md,
                padding:         '1.25rem',
                display:         'flex',
                alignItems:      'center',
                gap:             '0.9rem',
                animation:       'slideUp 0.3s ease both',
                animationDelay:  `${Math.min(i,8)*0.04}s`,
                transition:      'border-color 0.2s ease, box-shadow 0.2s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = theme.colors.primary; e.currentTarget.style.boxShadow = theme.shadow.lg; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = theme.colors.border;  e.currentTarget.style.boxShadow = theme.shadow.md; }}
              >
                <div style={{ width:'42px', height:'42px', borderRadius:'50%', backgroundColor:bg, color:fg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.88rem', fontWeight:'700', flexShrink:0 }}>
                  {initials}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize: theme.font.sm, fontWeight:'700', color: theme.colors.text, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{s.name}</div>
                  <div style={{ fontSize: theme.font.xs, color: theme.colors.textMuted, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{s.email}</div>
                </div>
                <div style={{ fontSize: theme.font.xs, color: theme.colors.textLight, flexShrink:0 }}>
                  {new Date(s.enrolled_at).toLocaleDateString('en-US',{month:'short',day:'numeric'})}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default StudentsTab;