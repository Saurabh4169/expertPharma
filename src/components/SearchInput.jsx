import React from 'react';
import { Search } from 'lucide-react';

export function SearchInput({
  value,
  onChange,
  placeholder = 'Search...',
  style,
  containerStyle,
  iconLeft = 13,
  inputPaddingLeft = 36,
  ariaLabel,
}) {
  return (
    <div style={{ position: 'relative', flex: 1, ...containerStyle }}>
      <Search
        size={15}
        style={{
          position: 'absolute',
          left: iconLeft,
          top: '50%',
          transform: 'translateY(-50%)',
          color: 'var(--text-muted)',
          pointerEvents: 'none',
        }}
      />
      <input
        className="input"
        aria-label={ariaLabel || placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          padding: `9px 12px 9px ${inputPaddingLeft}px`,
          borderRadius: 'var(--radius-pill)',
          fontSize: 13,
          borderColor: 'var(--border-light)',
          ...style,
        }}
      />
    </div>
  );
}
