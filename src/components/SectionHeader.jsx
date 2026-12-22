import React from 'react';

export function SectionHeader({
  title,
  actionLabel,
  onAction,
  actionColor = 'var(--navy-deep)',
  marginBottom = 12,
}) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom }}>
      <h2 style={{ fontSize: 17 }}>{title}</h2>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          style={{ fontSize: 13, fontWeight: 600, color: actionColor }}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
