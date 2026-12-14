import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const SECTION_LINKS = [
  { label: 'Home', hash: '#home' },
  { label: 'About', hash: '#about' },
  { label: 'Challenge', hash: '#challenge' },
  { label: 'Domains', hash: '#domains' },
  { label: 'Timeline', hash: '#timeline' },
  { label: 'Evaluation', hash: '#evaluation' },
  { label: 'FAQs', hash: '#faq' }
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/' || location.pathname === '';

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAnchor = (e, hash) => {
    e.preventDefault();
    setMobileOpen(false);

    if (hash === '#home') {
      if (!isHome) {
        navigate('/');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (!isHome) {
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

  const navClass = [
    'comic-nav',
    isHome ? 'comic-nav-home' : 'comic-nav-inner',
    scrolled ? 'scrolled' : '',
    mobileOpen ? 'open' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <nav id="nav" className={navClass} aria-label="Primary">
      <Link
        to="/"
        className="comic-brand"
        aria-label="AGENTATHON Home"
        onClick={() => setMobileOpen(false)}
      >
        <svg viewBox="150 1000 800 630" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M165 1020H510L512 1113H620V1612H510V1395H280V1612H165ZM280 1147V1307H510V1147Z"
          />
          <rect x="696" y="1110" width="92" height="92" />
          <circle cx="877" cy="1232" r="60" />
          <path d="M724 1262Q728 1238 748 1236Q760 1238 766 1252L782 1280Q790 1296 810 1300H880Q930 1300 930 1350V1612H836V1410Q836 1390 820 1380L770 1350Q760 1345 755 1335Z" />
        </svg>
        <span>
          AGENTAT<span className="comic-brand-accent">HON.</span>
        </span>
      </Link>

      <div className="comic-links" id="comic-links">
        {SECTION_LINKS.map((item) => (
          <a
            key={item.hash}
            href={item.hash}
            aria-current={item.hash === '#home' && isHome ? 'page' : undefined}
            onClick={(e) => handleAnchor(e, item.hash)}
          >
            {item.label}
          </a>
        ))}

        <Link
          to="/shortlist"
          aria-current={location.pathname === '/shortlist' ? 'page' : undefined}
          onClick={() => setMobileOpen(false)}
        >
          Shortlist
        </Link>
        <Link
          to="/results"
          aria-current={location.pathname === '/results' ? 'page' : undefined}
          onClick={() => setMobileOpen(false)}
        >
          Results
        </Link>

        {user ? (
          <>
            <Link
              to={portalPath}
              className="comic-mobile-only"
              aria-current={location.pathname === portalPath ? 'page' : undefined}
              onClick={() => setMobileOpen(false)}
            >
              {portalLabel}
            </Link>
            <button
              type="button"
              className="comic-mobile-link-btn comic-mobile-only"
              onClick={() => {
                setMobileOpen(false);
                logout();
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="comic-mobile-only"
            aria-current={location.pathname === '/login' ? 'page' : undefined}
            onClick={() => setMobileOpen(false)}
          >
            Login
          </Link>
        )}
      </div>

      <div className="comic-acct">
        {user ? (
          <>
            <button
              type="button"
              className="comic-login-link"
              onClick={() => {
                setMobileOpen(false);
                logout();
              }}
            >
              Logout
            </button>
            <Link to={portalPath} className="comic-reg" onClick={() => setMobileOpen(false)}>
              {portalLabel}
            </Link>
          </>
        ) : (
          <>
            <Link to="/login" className="comic-login-link" onClick={() => setMobileOpen(false)}>
              Login
            </Link>
            <Link to="/register" className="comic-reg" onClick={() => setMobileOpen(false)}>
              Register
            </Link>
          </>
        )}
      </div>

      <button
        type="button"
        className="comic-menu"
        id="menu"
        aria-expanded={mobileOpen}
        aria-controls="comic-links"
        onClick={() => setMobileOpen((prev) => !prev)}
      >
        {mobileOpen ? 'Close' : 'Menu'}
      </button>
    </nav>
  );
}
