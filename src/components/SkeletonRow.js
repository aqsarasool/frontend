import React from 'react';

const shimmerStyle = {
  background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
  backgroundSize: '400px 100%',
  animation: 'shimmer 1.4s ease infinite',
  borderRadius: '6px',
  height: '14px',
  display: 'block',
};

const SkeletonRow = ({ cols = 5 }) => (
  <tr>
    {Array.from({ length: cols }).map((_, i) => (
      <td key={i} style={{ padding: '1rem', borderBottom: '1px solid #f0f0f0' }}>
        <span style={{ ...shimmerStyle, width: i === 0 ? '30px' : i === cols - 1 ? '120px' : '70%' }} />
      </td>
    ))}
  </tr>
);

export const SkeletonCard = () => (
  <div style={{
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '1.5rem',
    boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
  }}>
    <span style={{ ...shimmerStyle, width: '60%', marginBottom: '0.75rem' }} />
    <span style={{ ...shimmerStyle, width: '90%', marginBottom: '0.5rem' }} />
    <span style={{ ...shimmerStyle, width: '75%', marginBottom: '1.25rem' }} />
    <span style={{ ...shimmerStyle, width: '40%', marginBottom: '1rem' }} />
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <span style={{ ...shimmerStyle, flex: 1, height: '34px', borderRadius: '6px' }} />
      <span style={{ ...shimmerStyle, flex: 1, height: '34px', borderRadius: '6px' }} />
    </div>
  </div>
);

export default SkeletonRow;