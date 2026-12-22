import React from 'react';

export function SplashScreen({ logoSrc = '/logo.png', alt = 'ExpertPharma, LLC' }) {
  return (
    <div className="phone-stage">
      <div
        className="phone-frame"
        style={{ background: '#ffffff', alignItems: 'center', justifyContent: 'center', padding: 32 }}
      >
        <img
          src={logoSrc}
          alt={alt}
          className="screen-enter"
          style={{ width: '100%', maxWidth: 260, height: 'auto', objectFit: 'contain' }}
        />
      </div>
    </div>
  );
}
