import React from 'react';

export function SegmentedToggle({ options, value, onChange, ariaLabel }) {
  const activeIndex = Math.max(
    0,
    options.findIndex((opt) => opt.id === value)
  );
  const count = options.length || 1;

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: `repeat(${count}, 1fr)`,
        background: '#ffffff',
        border: '1px solid var(--border-light)',
        borderRadius: 'var(--radius-pill)',
        padding: 4,
        boxShadow: '0 2px 10px rgba(19, 59, 122, 0.06)',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 4,
          bottom: 4,
          left: 4,
          width: `calc((100% - 8px) / ${count})`,
          borderRadius: 'var(--radius-pill)',
          background: 'var(--navy-gradient)',
          boxShadow: 'var(--navy-shadow-sm)',
          transform: `translateX(${activeIndex * 100}%)`,
          transition: 'transform 0.32s cubic-bezier(0.22, 1, 0.36, 1)',
          willChange: 'transform',
          pointerEvents: 'none',
        }}
      />
      {options.map((opt) => {
        const isActive = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(opt.id)}
            style={{
              position: 'relative',
              zIndex: 1,
              padding: '9px 12px',
              borderRadius: 'var(--radius-pill)',
              fontSize: 13,
              fontWeight: 700,
              color: isActive ? '#ffffff' : 'var(--text-secondary)',
              transition: 'color 0.24s ease',
              whiteSpace: 'nowrap',
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
