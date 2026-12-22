import React, { useState } from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { FIRM_INFO } from '../data/sampleData';

export function LoginScreen({ onLogin }) {
  const [tab, setTab] = useState('login'); // login | signup
  const [email, setEmail] = useState('counsel@lawfirm.example');
  const [password, setPassword] = useState('••••••••••••');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and password.');
      return;
    }
    onLogin({
      email: email.trim(),
      role: 'Law Firm',
      name: tab === 'signup' ? 'New Client' : 'Litigation Counsel',
    });
  };

  return (
    <div
      style={{
        minHeight: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: 'linear-gradient(160deg, #133b7a 0%, #1a4f9e 55%, #156b48 100%)',
      }}
    >
      {/* Top Rapido-style Brand Hero */}
      <div style={{ padding: '44px 24px 32px', color: '#ffffff' }}>
        <div
          style={{
            width: 50,
            height: 50,
            borderRadius: 14,
            background: 'rgba(255, 255, 255, 0.16)',
            border: '1px solid rgba(255, 255, 255, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 16,
          }}
        >
          <ShieldCheck size={26} color="#ffffff" />
        </div>
        <h1 style={{ color: '#ffffff', fontSize: 24, fontWeight: 700, margin: '0 0 6px' }}>
          {FIRM_INFO.name}
        </h1>
        <p style={{ margin: 0, fontSize: 13.5, color: 'rgba(255,255,255,0.85)' }}>
          {FIRM_INFO.principal} • Consulting &amp; Expert Witness
        </p>
      </div>

      {/* Bottom White Sheet */}
      <div
        style={{
          flex: 1,
          background: '#ffffff',
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          padding: '24px 22px 32px',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 -8px 30px rgba(15, 36, 66, 0.12)',
        }}
      >
        {/* Login / Sign Up Pill Toggle */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            background: 'var(--bg-subtle)',
            padding: 4,
            borderRadius: 'var(--radius-pill)',
            marginBottom: 22,
          }}
        >
          <button
            type="button"
            onClick={() => {
              setTab('login');
              setError('');
            }}
            style={{
              padding: '10px 12px',
              borderRadius: 'var(--radius-pill)',
              fontWeight: 700,
              fontSize: 14,
              background: tab === 'login' ? 'var(--navy-deep)' : 'transparent',
              color: tab === 'login' ? '#ffffff' : 'var(--text-secondary)',
              transition: 'all 0.15s ease',
            }}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('signup');
              setError('');
            }}
            style={{
              padding: '10px 12px',
              borderRadius: 'var(--radius-pill)',
              fontWeight: 700,
              fontSize: 14,
              background: tab === 'signup' ? 'var(--navy-deep)' : 'transparent',
              color: tab === 'signup' ? '#ffffff' : 'var(--text-secondary)',
              transition: 'all 0.15s ease',
            }}
          >
            Sign Up
          </button>
        </div>

        {error && (
          <div
            role="alert"
            style={{
              background: 'var(--status-error-bg)',
              color: 'var(--status-error-text)',
              padding: '10px 14px',
              borderRadius: 'var(--radius-sm)',
              fontSize: 13,
              marginBottom: 14,
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
          <div>
            <label className="label" htmlFor="auth-email">Email</label>
            <input
              id="auth-email"
              type="email"
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="label" htmlFor="auth-password">Password</label>
            <input
              id="auth-password"
              type="password"
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '13px 18px', marginTop: 'auto', fontSize: 15 }}
          >
            {tab === 'login' ? 'Login' : 'Create Account'}
            <ArrowRight size={17} />
          </button>
        </form>
      </div>
    </div>
  );
}
