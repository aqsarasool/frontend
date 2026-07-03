import React, { useState, useMemo } from 'react';
import { theme } from '../../styles/theme';
import UserCard from './UserCard';
import SearchBar from './SearchBar';
import EmptyState from './EmptyState';
import ActionButton from '../ActionButton';
import SkeletonRow, { SkeletonCard } from '../SkeletonRow';
import { CountBadge } from './Badge';

const UserListSection = ({
  title,
  icon,
  users,
  loading,
  onAdd,
  onEdit,
  onDelete,
  emptyIcon,
  emptyTitle,
  emptySubtitle,
  accentColor = theme.colors.primary,
}) => {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() =>
    users.filter(u =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
    ),
  [users, search]);

  return (
    <div style={{ animation: 'fadeIn 0.25s ease' }}>
      {/* Section header */}
      <div style={{
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'space-between',
        flexWrap:       'wrap',
        gap:            '1rem',
        marginBottom:   '1.5rem',
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:'0.6rem' }}>
          <span style={{ fontSize:'1.3rem' }}>{icon}</span>
          <h2 style={{
            fontSize:      theme.font.xl,
            fontWeight:    '800',
            color:         theme.colors.text,
            letterSpacing: '-0.03em',
            margin:        0,
          }}>
            {title}
          </h2>
          {!loading && (
            <CountBadge count={users.length} color={accentColor} />
          )}
        </div>

        <div style={{ display:'flex', alignItems:'center', gap:'0.75rem', flexWrap:'wrap' }}>
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder={`Search ${title.toLowerCase()}…`}
          />
          <ActionButton
            onClick={onAdd}
            style={{ backgroundColor: accentColor, boxShadow: `0 2px 8px ${accentColor}40`, whiteSpace:'nowrap' }}
          >
            + Add {title.slice(0, -1)}
          </ActionButton>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))', gap:'1.25rem' }}>
          {Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div style={{
          backgroundColor: '#fff',
          borderRadius:    theme.radius.lg,
          border:          `1px dashed ${theme.colors.border}`,
        }}>
          {search ? (
            <EmptyState
              icon="🔍"
              title="No results"
              subtitle={`No ${title.toLowerCase()} match "${search}"`}
            />
          ) : (
            <EmptyState
              icon={emptyIcon}
              title={emptyTitle}
              subtitle={emptySubtitle}
              action={
                <ActionButton
                  onClick={onAdd}
                  style={{ backgroundColor: accentColor }}
                >
                  + Add first {title.slice(0, -1).toLowerCase()}
                </ActionButton>
              }
            />
          )}
        </div>
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))', gap:'1.25rem' }}>
          {filtered.map((u, i) => (
            <UserCard
              key={u.id}
              user={u}
              index={i}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default UserListSection;