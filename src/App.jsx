import { useState } from 'react';
import {
  Navigate,
  Route,
  Routes,
  useNavigate,
} from 'react-router-dom';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function BrandMark({ light = false }) {
  return (
    <a
      className={`brand${light ? ' brand--light' : ''}`}
      href="/"
      aria-label="Northstar home"
    >
      <span className="brand__icon" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <path
            d="M16 2.5 19.5 12.5 29.5 16 19.5 19.5 16 29.5 12.5 19.5 2.5 16 12.5 12.5 16 2.5Z"
            fill="currentColor"
          />
          <circle cx="16" cy="16" r="3.2" fill="#273A34" />
        </svg>
      </span>
      <span>northstar</span>
    </a>
  );
}

function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState({});
  const [requestError, setRequestError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  function validateForm() {
    const nextErrors = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailPattern.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Please enter your password.';
    } else if (password.length < 8) {
      nextErrors.password = 'Your password must be at least 8 characters.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setRequestError('');

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password, rememberMe }),
      });
      const result = await response.json();

      if (!response.ok) {
        setRequestError(result.message || 'We could not sign you in. Try again.');
        return;
      }

      onLogin(result.user);
      navigate('/dashboard', { replace: true });
    } catch {
      setRequestError(
        'The sign-in API is unavailable. GitHub Pages hosts only this frontend; the Express API must run separately.',
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="auth-layout">
      <section className="welcome-panel" aria-label="About Northstar">
        <div className="welcome-panel__top">
          <BrandMark light />
          <span className="welcome-panel__label">A little more in sync</span>
        </div>

        <div className="welcome-copy">
          <div className="welcome-copy__eyebrow">
            <span className="status-dot" />
            YOUR WORK, IN A BETTER RHYTHM
          </div>
          <h1>
            Make room
            <br />
            for <span>good work.</span>
          </h1>
          <p>
            A thoughtful space for your team to find focus, make progress, and
            enjoy the work along the way.
          </p>
        </div>

        <div className="orbit-art" aria-hidden="true">
          <div className="orbit orbit--outer" />
          <div className="orbit orbit--middle" />
          <div className="orbit orbit--inner" />
          <span className="orbit-star orbit-star--one">✳</span>
          <span className="orbit-star orbit-star--two">✦</span>
          <span className="orbit-star orbit-star--three">✧</span>
          <div className="orbit-core">
            <svg viewBox="0 0 48 48" fill="none">
              <path
                d="M24 4 29.2 18.8 44 24l-14.8 5.2L24 44l-5.2-14.8L4 24l14.8-5.2L24 4Z"
                fill="currentColor"
              />
              <circle cx="24" cy="24" r="4.2" fill="#273A34" />
            </svg>
          </div>
        </div>

        <div className="welcome-panel__bottom">
          <p>“The best work happens when everything just clicks.”</p>
          <span>Made for teams like yours</span>
        </div>
      </section>

      <section className="form-panel" aria-labelledby="login-title">
        <div className="form-panel__top">
          <span>New around here?</span>
          <a className="text-link" href="mailto:hello@northstar.dev">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="login-card">
          <div className="login-card__heading">
            <p className="eyebrow">WELCOME BACK</p>
            <h2 id="login-title">Sign in to Northstar</h2>
            <p className="login-card__subtitle">
              Your next great workday starts here.
            </p>
          </div>

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="email">Email address</label>
              <div className={`input-wrap${errors.email ? ' input-wrap--error' : ''}`}>
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <rect x="2.5" y="4" width="15" height="12" rx="2.3" />
                  <path d="m3.5 5.5 6.5 5 6.5-5" />
                </svg>
                <input
                  autoComplete="email"
                  id="email"
                  name="email"
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setErrors((current) => ({ ...current, email: '' }));
                    setRequestError('');
                  }}
                  placeholder="you@company.com"
                  type="email"
                  value={email}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
              </div>
              {errors.email && (
                <p className="field-error" id="email-error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="field">
              <div className="field__label-row">
                <label htmlFor="password">Password</label>
                <a
                  className="text-link text-link--small"
                  href="mailto:hello@northstar.dev?subject=Reset%20my%20password"
                >
                  Forgot password?
                </a>
              </div>
              <div
                className={`input-wrap${errors.password ? ' input-wrap--error' : ''}`}
              >
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <rect x="3.5" y="8.5" width="13" height="9" rx="2" />
                  <path d="M6.5 8.5V6a3.5 3.5 0 0 1 7 0v2.5M10 12v2" />
                </svg>
                <input
                  autoComplete="current-password"
                  id="password"
                  name="password"
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setErrors((current) => ({ ...current, password: '' }));
                    setRequestError('');
                  }}
                  placeholder="Enter your password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? 'password-error' : undefined
                  }
                />
                <button
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="password-toggle"
                  onClick={() => setShowPassword((visible) => !visible)}
                  type="button"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {errors.password && (
                <p className="field-error" id="password-error" role="alert">
                  {errors.password}
                </p>
              )}
            </div>

            <label className="remember-option">
              <input
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
                type="checkbox"
              />
              <span className="remember-option__box" aria-hidden="true">
                <svg viewBox="0 0 14 14" fill="none">
                  <path d="m3 7 2.5 2.5L11 4" />
                </svg>
              </span>
              <span>Keep me signed in</span>
            </label>

            {requestError && (
              <div className="form-alert" role="alert">
                <span aria-hidden="true">!</span>
                {requestError}
              </div>
            )}

            <button className="submit-button" disabled={isLoading} type="submit">
              {isLoading ? (
                <>
                  <span className="spinner" aria-hidden="true" />
                  Signing you in…
                </>
              ) : (
                <>
                  Sign in <span aria-hidden="true">→</span>
                </>
              )}
            </button>
          </form>

          <div className="demo-note">
            <div className="demo-note__icon" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="none">
                <path d="M10 2.5 3.5 5v4.2c0 4.1 2.8 6.9 6.5 8.3 3.7-1.4 6.5-4.2 6.5-8.3V5L10 2.5Z" />
                <path d="m7.3 9.8 1.8 1.8 3.8-4" />
              </svg>
            </div>
            <div>
              <strong>Just exploring?</strong>
              <p>
                Demo: <span>demo@northstar.dev</span> · <span>Welcome2026!</span>
              </p>
            </div>
          </div>
        </div>

        <footer className="form-footer">
          <span>© 2026 Northstar Studio</span>
          <div>
            <a href="mailto:hello@northstar.dev?subject=Privacy">Privacy</a>
            <a href="mailto:hello@northstar.dev?subject=Terms">Terms</a>
          </div>
        </footer>
      </section>
    </main>
  );
}

function Dashboard({ user, onLogout }) {
  return (
    <main className="dashboard">
      <header className="dashboard__header">
        <BrandMark />
        <button className="sign-out-button" onClick={onLogout} type="button">
          Sign out <span aria-hidden="true">↗</span>
        </button>
      </header>
      <section className="dashboard__content">
        <p className="eyebrow">YOUR NORTHSTAR</p>
        <h1>
          Good to have you here,
          <br />
          <span>{user.name.split(' ')[0]}.</span>
        </h1>
        <p className="dashboard__intro">
          You’re signed in as {user.email}. Your space is ready when you are.
        </p>
        <div className="dashboard-card">
          <span className="dashboard-card__icon" aria-hidden="true">
            ✳
          </span>
          <div>
            <h2>Your dashboard is looking bright.</h2>
            <p>
              This is a demo destination. You’ve completed the Northstar
              sign-in flow.
            </p>
          </div>
          <span className="dashboard-card__arrow" aria-hidden="true">
            ↗
          </span>
        </div>
        <div className="dashboard__detail">
          <span className="status-dot" />
          SESSION ACTIVE <span>·</span> SIGNED IN SECURELY FOR THIS DEMO
        </div>
      </section>
      <footer className="dashboard__footer">A little more in sync. © 2026</footer>
    </main>
  );
}

export default function App() {
  const [user, setUser] = useState(null);

  function handleLogout() {
    setUser(null);
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          user ? (
            <Navigate replace to="/dashboard" />
          ) : (
            <LoginPage onLogin={setUser} />
          )
        }
      />
      <Route
        path="/dashboard"
        element={
          user ? (
            <Dashboard user={user} onLogout={handleLogout} />
          ) : (
            <Navigate replace to="/" />
          )
        }
      />
      <Route
        path="*"
        element={<Navigate replace to={user ? '/dashboard' : '/'} />}
      />
    </Routes>
  );
}
