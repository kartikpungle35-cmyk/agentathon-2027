import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { user, loading: authLoading, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!authLoading && user) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await login({ email: email.trim(), password });
      if (data.user?.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="portal-page portal-page-black">
      <div className="container">
        <div className="auth-shell-narrow">
          <div className="portal-header">
            <div>
              <span className="eyebrow">PORTAL ACCESS</span>
              <h1 className="section-title-display" style={{ color: 'var(--paper)', marginBottom: 0 }}>
                TEAM &amp; ADMIN LOGIN.
              </h1>
            </div>
          </div>

          <form className="portal-card" onSubmit={handleSubmit}>
            {error && <div className="alert-box alert-error">{error}</div>}

            <div className="field-group">
              <label className="field-label" htmlFor="loginEmail">Email Address</label>
              <input
                id="loginEmail"
                type="email"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                className="brutal-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="leader@university.edu"
                required
              />
              <small className="font-mono" style={{ fontSize: '11px', color: 'var(--muted-light)' }}>
                Participants: sign in using the Team Lead email registered during Team Registration.
              </small>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="loginPassword">Password</label>
              <div style={{ display: 'flex' }}>
                <input
                  id="loginPassword"
                  type={showPw ? 'text' : 'password'}
                  autoComplete="current-password"
                  className="brutal-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ borderRadius: '10px 0 0 10px' }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPw((p) => !p)}
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                  style={{
                    backgroundColor: 'var(--black-elevated)',
                    color: 'var(--paper)',
                    border: '1px solid var(--line-dark-strong)',
                    borderLeft: 'none',
                    borderRadius: '0 10px 10px 0',
                    paddingInline: '12px'
                  }}
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-orange" style={{ width: '100%' }} disabled={loading}>
              {loading ? 'AUTHENTICATING...' : 'SIGN IN TO PORTAL →'}
            </button>

            <div
              style={{
                marginTop: '20px',
                paddingTop: '16px',
                borderTop: '1px solid var(--line-dark)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '10px',
                fontSize: '13px'
              }}
            >
              <span style={{ color: 'var(--muted-light)' }}>New team entering Round 1?</span>
              <Link to="/register" className="inline-action-link">
                Register Your Team →
              </Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
