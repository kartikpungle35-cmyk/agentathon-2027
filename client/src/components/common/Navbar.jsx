import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import BrandWordmark from './BrandWordmark';

const SECTION_LINKS = [
  { label: 'About', hash: '#about' },
  { label: 'Challenge', hash: '#challenge' },
  { label: 'Domains', hash: '#domains' },
  { label: 'Timeline', hash: '#timeline' },
  { label: 'Evaluation', hash: '#evaluation' },
  { label: 'FAQ', hash: '#faq' }
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchor = (e, hash) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: hash } });
      return;
    }
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const portalPath = user?.role === 'admin' ? '/admin' : '/dashboard';
  const portalLabel = user?.role === 'admin' ? 'Admin Panel' : 'Dashboard';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <BrandWordmark onClick={() => setMobileOpen(false)} />

        <nav className="nav-links" aria-label="Primary navigation">
          {SECTION_LINKS.map((item) => (
            <a
              key={item.hash}
              href={item.hash}
              className="nav-link"
              onClick={(e) => handleAnchor(e, item.hash)}
            >
              {item.label}
            </a>
          ))}
          <span className="nav-divider" aria-hidden="true" />
          <Link to="/shortlist" className={`nav-link ${location.pathname === '/shortlist' ? 'active' : ''}`}>
            Shortlist
          </Link>
          <Link to="/results" className={`nav-link ${location.pathname === '/results' ? 'active' : ''}`}>
            Results
          </Link>
          {user ? (
            <Link to={portalPath} className={`nav-link ${location.pathname === portalPath ? 'active' : ''}`}>
              {portalLabel}
            </Link>
          ) : (
            <Link to="/login" className={`nav-link ${location.pathname === '/login' ? 'active' : ''}`}>
              Login
            </Link>
          )}
        </nav>

        <div className="nav-actions">
          {user ? (
            <>
              <Link to={portalPath} className="btn btn-orange btn-sm">
                {user.role === 'admin' ? 'Admin Console →' : 'Team Portal →'}
              </Link>
              <button type="button" className="btn btn-outline-light btn-sm" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/register" className="btn btn-orange btn-sm">
              Register Your Team →
            </Link>
          )}
        </div>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer open">
          <div className="mobile-drawer-links">
            {SECTION_LINKS.map((item) => (
              <a
                key={item.hash}
                href={`/${item.hash}`}
                className="nav-link"
                onClick={(e) => handleAnchor(e, item.hash)}
              >
                {item.label}
              </a>
            ))}
            <Link to="/shortlist" className="nav-link" onClick={() => setMobileOpen(false)}>
              Shortlist
            </Link>
            <Link to="/results" className="nav-link" onClick={() => setMobileOpen(false)}>
              Results
            </Link>
            {user ? (
              <Link to={portalPath} className="nav-link" onClick={() => setMobileOpen(false)}>
                {portalLabel}
              </Link>
            ) : (
              <Link to="/login" className="nav-link" onClick={() => setMobileOpen(false)}>
                Login
              </Link>
            )}
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {user ? (
              <>
                <Link to={portalPath} className="btn btn-orange btn-sm" onClick={() => setMobileOpen(false)}>
                  {portalLabel} →
                </Link>
                <button
                  type="button"
                  className="btn btn-outline-light btn-sm"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/register" className="btn btn-orange btn-sm" onClick={() => setMobileOpen(false)}>
                Register Your Team →
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
