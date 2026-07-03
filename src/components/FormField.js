import React, { useState } from 'react';

const FormField = ({ label, error, style = {}, ...props }) => {
  const [focused, setFocused] = useState(false);

  return (
    <div style={{ marginBottom: '1rem', ...style }}>
      {label && (
        <label style={{
          display: 'block',
          marginBottom: '0.35rem',
          fontSize: '0.82rem',
          fontWeight: '600',
          color: focused ? '#e94560' : '#666',
          transition: 'color 0.2s ease',
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
        }}>
          {label}
        </label>
      )}
      {props.type === 'textarea' ? (
        <textarea
          {...props}
          style={{
            width: '100%',
            padding: '0.75rem 1rem',
            border: `1.5px solid ${focused ? '#e94560' : error ? '#e74c3c' : '#e8e8e8'}`,
            borderRadius: '8px',
            fontSize: '0.95rem',
            outline: 'none',
            resize: 'vertical',
            minHeight: '80px',
            transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
            boxShadow: focused ? '0 0 0 3px rgba(233,69,96,0.08)' : 'none',
            fontFamily: 'inherit',
          }}
          onFocus={e => { setFocused(true); props.onFocus?.(e); }}
          onBlur={e  => { setFocused(false); props.onBlur?.(e);  }}
        />
      ) : (
        <input
          {...props}
          style={{
            width: '100%',
            padding: '0.75rem 1rem',
            border: `1.5px solid ${focused ? '#e94560' : error ? '#e74c3c' : '#e8e8e8'}`,
            borderRadius: '8px',
            fontSize: '0.95rem',
            outline: 'none',
            transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
            boxShadow: focused ? '0 0 0 3px rgba(233,69,96,0.08)' : 'none',
          }}
          onFocus={e => { setFocused(true); props.onFocus?.(e); }}
          onBlur={e  => { setFocused(false); props.onBlur?.(e);  }}
        />
      )}
      {error && (
        <span style={{
          display: 'block',
          marginTop: '0.3rem',
          fontSize: '0.8rem',
          color: '#e74c3c',
          animation: 'slideUp 0.2s ease',
        }}>
          {error}
        </span>
      )}
    </div>
  );
};

export const SelectField = ({ label, children, style = {}, ...props }) => {
  const [focused, setFocused] = useState(false);

  return (
    <div style={{ marginBottom: '1rem', ...style }}>
      {label && (
        <label style={{
          display: 'block',
          marginBottom: '0.35rem',
          fontSize: '0.82rem',
          fontWeight: '600',
          color: focused ? '#e94560' : '#666',
          transition: 'color 0.2s ease',
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
        }}>
          {label}
        </label>
      )}
      <select
        {...props}
        style={{
          width: '100%',
          padding: '0.75rem 1rem',
          border: `1.5px solid ${focused ? '#e94560' : '#e8e8e8'}`,
          borderRadius: '8px',
          fontSize: '0.95rem',
          outline: 'none',
          backgroundColor: '#fff',
          cursor: 'pointer',
          transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
          boxShadow: focused ? '0 0 0 3px rgba(233,69,96,0.08)' : 'none',
          appearance: 'none',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23888' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 1rem center',
          paddingRight: '2.5rem',
        }}
        onFocus={() => setFocused(true)}
        onBlur={()  => setFocused(false)}
      >
        {children}
      </select>
    </div>
  );
};

export default FormField;