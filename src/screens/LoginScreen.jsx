import React, { useState } from 'react';
import { Eye, EyeOff, CheckCircle2 } from 'lucide-react';

function AppleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#111827" aria-hidden="true">
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.4 3.62v3.01h3.88c2.27-2.09 3.58-5.17 3.58-8.84z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.9l-3.88-3.01c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.26v3.11A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.37-2.28V6.61H1.26A12 12 0 0 0 0 12c0 1.94.46 3.77 1.26 5.39l4.01-3.11z" />
      <path fill="#EA4335" d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.26 6.61l4.01 3.11C6.22 6.87 8.87 4.76 12 4.76z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2" aria-hidden="true">
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.02 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.09 24 18.09 24 12.07z" />
    </svg>
  );
}

export function LoginScreen({ onLogin }) {
  const [tab, setTab] = useState('login'); // login | signup
  const [email, setEmail] = useState('counsel@lawfirm.example');
  const [password, setPassword] = useState('ExpertPharma2026');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password.trim()) {
      setError('Please enter your email and password.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (tab === 'signup' && password.trim().length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    onLogin({
      email: trimmedEmail,
      role: 'Law Firm',
      name: tab === 'signup' ? 'New Client' : 'Litigation Counsel',
    });
  };

  const handleForgotPassword = () => {
    setError('');
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError('Enter your email above to receive a reset link.');
      return;
    }
    setInfo(`Password reset link sent to ${trimmedEmail}.`);
  };

  const handleSocialLogin = (provider) => {
    setError('');
    setInfo('');
    onLogin({
      email: `user@${provider.toLowerCase()}.example`,
      role: 'Law Firm',
      name: 'Litigation Counsel',
    });
  };

  const switchTab = (next) => {
    setTab(next);
    setError('');
    setInfo('');
  };

  return (
    <div
      style={{
        flex: 1,
        minHeight: '100%',
        background: '#ffffff',
        padding: 'calc(56px + env(safe-area-inset-top, 0px)) 24px calc(32px + env(safe-area-inset-bottom, 0px))',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {/* Centered Heading & Subtitle */}
      <div style={{ textAlign: 'center', marginBottom: 34 }}>
        <h1
          style={{
            fontSize: 27,
            fontWeight: 700,
            color: 'var(--navy-deep)',
            margin: '0 0 8px',
            letterSpacing: '-0.02em',
          }}
        >
          {tab === 'login' ? 'Sign In' : 'Create Account'}
        </h1>
        <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-muted)' }}>
          {tab === 'login'
            ? "Hi! Welcome back, you've been missed"
            : 'Fill your email and password to get started'}
        </p>
      </div>

      {error && (
        <div
          role="alert"
          style={{
            background: 'var(--status-error-bg)',
            color: 'var(--status-error-text)',
            padding: '10px 14px',
            borderRadius: 'var(--radius-sm)',
            fontSize: 12.5,
            marginBottom: 16,
          }}
        >
          {error}
        </div>
      )}

      {info && (
        <div
          role="status"
          style={{
            background: 'var(--bg-highlight)',
            color: 'var(--navy-deep)',
            border: '1px solid var(--border-medium)',
            padding: '10px 14px',
            borderRadius: 'var(--radius-sm)',
            fontSize: 12.5,
            marginBottom: 16,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <CheckCircle2 size={15} style={{ flexShrink: 0 }} />
          <span>{info}</span>
        </div>
      )}

      {/* Email & Password Form */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div>
          <label
            htmlFor="auth-email"
            style={{
              display: 'block',
              fontSize: 13,
              fontWeight: 500,
              color: 'var(--text-primary)',
              marginBottom: 8,
            }}
          >
            Email
          </label>
          <input
            id="auth-email"
            type="email"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@gmail.com"
            style={{
              padding: '13px 16px',
              borderRadius: 12,
              background: 'var(--bg-page)',
              border: '1px solid var(--border-light)',
              fontSize: 14,
            }}
          />
        </div>

        <div>
          <label
            htmlFor="auth-password"
            style={{
              display: 'block',
              fontSize: 13,
              fontWeight: 500,
              color: 'var(--text-primary)',
              marginBottom: 8,
            }}
          >
            Password
          </label>
          <div style={{ position: 'relative' }}>
            <input
              id="auth-password"
              type={showPassword ? 'text' : 'password'}
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              style={{
                padding: '13px 46px 13px 16px',
                borderRadius: 12,
                background: 'var(--bg-page)',
                border: '1px solid var(--border-light)',
                fontSize: 14,
              }}
            />
            <button
              type="button"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((s) => !s)}
              style={{
                position: 'absolute',
                right: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                width: 32,
                height: 32,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-primary)',
              }}
            >
              {showPassword ? <Eye size={19} strokeWidth={1.8} /> : <EyeOff size={19} strokeWidth={1.8} />}
            </button>
          </div>

          {tab === 'login' && (
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 10 }}>
              <button
                type="button"
                onClick={handleForgotPassword}
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: 'var(--navy-deep)',
                  textDecoration: 'underline',
                  textUnderlineOffset: 3,
                }}
              >
                Forgot Password?
              </button>
            </div>
          )}
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          style={{
            width: '100%',
            padding: '14px 18px',
            marginTop: 8,
            fontSize: 15.5,
            fontWeight: 600,
            boxShadow: 'var(--navy-shadow)',
          }}
        >
          {tab === 'login' ? 'Sign In' : 'Sign Up'}
        </button>
      </form>

      {/* Divider */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          margin: '28px 0 22px',
        }}
      >
        <div style={{ flex: 1, height: 1, background: 'var(--border-light)' }} />
        <span style={{ fontSize: 12.5, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
          {tab === 'login' ? 'Or sign in with' : 'Or sign up with'}
        </span>
        <div style={{ flex: 1, height: 1, background: 'var(--border-light)' }} />
      </div>

      {/* Circular Social Buttons */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 32 }}>
        {[
          { name: 'Apple', icon: AppleIcon },
          { name: 'Google', icon: GoogleIcon },
          { name: 'Facebook', icon: FacebookIcon },
        ].map(({ name, icon: Icon }) => (
          <button
            key={name}
            type="button"
            aria-label={`${tab === 'login' ? 'Sign in' : 'Sign up'} with ${name}`}
            onClick={() => handleSocialLogin(name)}
            style={{
              width: 54,
              height: 54,
              borderRadius: '50%',
              background: '#ffffff',
              border: '1px solid var(--border-light)',
              boxShadow: '0 2px 10px rgba(19, 59, 122, 0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'transform 0.15s ease, border-color 0.15s ease',
            }}
          >
            <Icon />
          </button>
        ))}
      </div>

      {/* Bottom Switch Link */}
      <div style={{ textAlign: 'center', fontSize: 13.5, color: 'var(--text-secondary)' }}>
        {tab === 'login' ? (
          <>
            Don&apos;t have an account?{' '}
            <button
              type="button"
              onClick={() => switchTab('signup')}
              style={{
                color: 'var(--navy-deep)',
                fontWeight: 600,
                textDecoration: 'underline',
                textUnderlineOffset: 3,
              }}
            >
              Sign Up
            </button>
          </>
        ) : (
          <>
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => switchTab('login')}
              style={{
                color: 'var(--navy-deep)',
                fontWeight: 600,
                textDecoration: 'underline',
                textUnderlineOffset: 3,
              }}
            >
              Sign In
            </button>
          </>
        )}
      </div>
    </div>
  );
}
