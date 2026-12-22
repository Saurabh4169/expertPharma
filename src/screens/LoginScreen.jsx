import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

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
        background: '#ffffff',
        padding: '36px 22px 28px',
      }}
    >
      {/* Clean White Logo Header */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 28 }}>
        <img
          src="/logo.png"
          alt="ExpertPharma, LLC"
          style={{ width: '100%', maxWidth: 230, height: 'auto', objectFit: 'contain' }}
        />
      </div>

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
            background: tab === 'login' ? 'var(--navy-gradient)' : 'transparent',
            color: tab === 'login' ? '#ffffff' : 'var(--text-secondary)',
            boxShadow: tab === 'login' ? 'var(--navy-shadow-sm)' : 'none',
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
            background: tab === 'signup' ? 'var(--navy-gradient)' : 'transparent',
            color: tab === 'signup' ? '#ffffff' : 'var(--text-secondary)',
            boxShadow: tab === 'signup' ? 'var(--navy-shadow-sm)' : 'none',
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
  );
}
