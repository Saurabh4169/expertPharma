import React from 'react';
import { Loader2, Inbox, AlertTriangle } from 'lucide-react';

export function StateView({ type, title, message, actionLabel, onAction }) {
  if (type === 'loading') {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '44px 20px' }} role="status" aria-live="polite">
        <Loader2 size={32} className="spin" style={{ color: 'var(--green-deep)', margin: '0 auto 12px' }} />
        <h3 style={{ fontSize: '17px', marginBottom: '6px' }}>{title || 'Loading data...'}</h3>
        <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '14px' }}>
          {message || 'Retrieving secure records from ExpertPharma, LLC.'}
        </p>
      </div>
    );
  }

  if (type === 'error') {
    return (
      <div
        className="card"
        style={{
          textAlign: 'center',
          padding: '44px 20px',
          borderColor: '#f5c2c2',
          background: 'var(--status-error-bg)',
        }}
        role="alert"
      >
        <AlertTriangle size={32} style={{ color: 'var(--status-error-text)', margin: '0 auto 12px' }} />
        <h3 style={{ fontSize: '17px', color: 'var(--status-error-text)', marginBottom: '6px' }}>
          {title || 'Unable to load records'}
        </h3>
        <p style={{ color: 'var(--status-error-text)', margin: '0 0 16px', fontSize: '14px' }}>
          {message || 'A temporary connection issue occurred. Please try again.'}
        </p>
        {onAction && (
          <button type="button" className="btn btn-outline btn-sm" onClick={onAction}>
            {actionLabel || 'Retry'}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="card" style={{ textAlign: 'center', padding: '44px 20px' }}>
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          background: 'var(--bg-highlight)',
          color: 'var(--green-deep)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 12px',
        }}
      >
        <Inbox size={24} />
      </div>
      <h3 style={{ fontSize: '17px', marginBottom: '6px' }}>{title || 'No records found'}</h3>
      <p style={{ color: 'var(--text-muted)', margin: '0 0 16px', fontSize: '14px' }}>
        {message || 'There are currently no items to display.'}
      </p>
      {onAction && (
        <button type="button" className="btn btn-primary btn-sm" onClick={onAction}>
          {actionLabel || 'Create New'}
        </button>
      )}
    </div>
  );
}
