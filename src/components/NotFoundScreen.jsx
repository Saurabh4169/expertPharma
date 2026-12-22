import React from 'react';

export function NotFoundScreen({ onGoHome }) {
  return (
    <div className="card" style={{ textAlign: 'center', padding: '44px 20px' }}>
      <h2 style={{ fontSize: 20, marginBottom: 8 }}>Page Not Found</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: 13.5, marginBottom: 18 }}>
        The requested section does not exist in ExpertPharma, LLC.
      </p>
      <button type="button" className="btn btn-primary btn-sm" onClick={onGoHome}>
        Back to Home
      </button>
    </div>
  );
}
