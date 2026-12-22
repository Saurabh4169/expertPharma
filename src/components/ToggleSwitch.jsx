import React from 'react';

export function ToggleSwitch({ checked, onChange, ariaLabel }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      style={{
        position: 'relative',
        width: 44,
        height: 26,
        borderRadius: 999,
        padding: 3,
        background: checked ? 'var(--navy-gradient)' : 'var(--border-medium)',
        boxShadow: checked ? 'var(--navy-shadow-sm)' : 'none',
        transition: 'background 0.2s ease',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <span
        style={{
          width: 20,
          height: 20,
          borderRadius: '50%',
          background: '#ffffff',
          boxShadow: '0 1px 4px rgba(0, 0, 0, 0.2)',
          transform: checked ? 'translateX(18px)' : 'translateX(0)',
          transition: 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)',
          display: 'block',
        }}
      />
    </button>
  );
}
