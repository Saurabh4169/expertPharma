import React from 'react';
import { Bell, ChevronLeft } from 'lucide-react';

export function AppHeader({
  isHome,
  firmName,
  title,
  unreadCount = 0,
  onOpenNotifications,
  onBack,
}) {
  if (isHome) {
    return (
      <header className="topbar" style={{ paddingTop: 6, paddingBottom: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img
            src="/logo-icon.png"
            alt={firmName}
            style={{ height: 32, width: 32, borderRadius: 8, objectFit: 'contain', display: 'block' }}
          />
          <span style={{ fontWeight: 700, color: 'var(--navy-deep)', fontSize: 16 }}>
            {firmName}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            aria-label="Notifications"
            onClick={onOpenNotifications}
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              background: 'var(--bg-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            <Bell size={17} style={{ color: 'var(--navy-deep)' }} />
            {unreadCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: 5,
                  right: 6,
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: 'var(--gold-accent)',
                  boxShadow: '0 0 0 2px #ffffff',
                }}
              />
            )}
          </button>
        </div>
      </header>
    );
  }

  return (
    <header className="topbar" style={{ justifyContent: 'space-between' }}>
      <button
        type="button"
        aria-label="Back"
        onClick={onBack}
        style={{
          width: 34,
          height: 34,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text-primary)',
        }}
      >
        <ChevronLeft size={20} />
      </button>
      <span
        style={{
          fontWeight: 700,
          fontSize: 13.5,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'var(--text-primary)',
        }}
      >
        {title}
      </span>
      <div style={{ width: 34 }} />
    </header>
  );
}
