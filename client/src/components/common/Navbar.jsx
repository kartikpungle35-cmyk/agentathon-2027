import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { assetUrl } from '../../utils/assetPath';

const SECTION_LINKS = [
  { label: 'Home', hash: '#home', id: 'home' },
  { label: 'About', hash: '#about', id: 'about' },
  { label: 'Challenge', hash: '#challenge', id: 'challenge' },
  { label: 'Domains', hash: '#domains', id: 'domains' },
  { label: 'Timeline', hash: '#timeline', id: 'timeline' },
  { label: 'Evaluation', hash: '#evaluation', id: 'evaluation' },
  { label: 'FAQs', hash: '#faq', id: 'faq' }
];

const LIGHT_PORTAL_PATHS = ['/register', '/submit', '/results'];
const LIGHT_HOME_SECTION_IDS = ['about', 'challenge', 'faq-list'];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [overLight, setOverLight] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/' || location.pathname === '';

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isHome) {
      setActiveId('');
      setOverLight(LIGHT_PORTAL_PATHS.includes(location.pathname));
      return undefined;
    }

    const updateNavState = () => {
      const checkY = 82;
      let isLightNow = false;
      for (const id of LIGHT_HOME_SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= checkY && rect.bottom > checkY) {
            isLightNow = true;
            break;
          }
        }
      }
      setOverLight(isLightNow);

      let current = 'home';
      let bestTop = -Infinity;
      for (const item of SECTION_LINKS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.top > bestTop) {
            bestTop = rect.top;
            current = item.id;
          }
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120) {
        current = 'faq';
      }
      setActiveId(current);
    };

    updateNavState();
    window.addEventListener('scroll', updateNavState, { passive: true });
    window.addEventListener('resize', updateNavState);
    return () => {
      window.removeEventListener('scroll', updateNavState);
      window.removeEventListener('resize', updateNavState);
    };
  }, [isHome, location.pathname]);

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
    'figma-nav',
    isHome ? 'figma-nav-home' : 'figma-nav-inner',
    overLight && !mobileOpen ? 'figma-nav-over-light' : '',
    mobileOpen ? 'open' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <nav id="nav" className={navClass} aria-label="Primary">
      <div className="figma-nav-plate" aria-hidden="true">
        <img src={assetUrl('figma-header-left-plate.svg')} alt="" width="310" height="82" />
      </div>

      <div className="figma-nav-left">
        <Link
          to="/"
          className="figma-logo-agentathon"
          aria-label="AGENTATHON Home"
          onClick={() => setMobileOpen(false)}
        >
          <span className="figma-brand-wordmark">AGENTATHON</span>
        </Link>
      </div>

      <div className="figma-nav-links" id="figma-links">
        {SECTION_LINKS.map((item) => (
          <a
            key={item.hash}
            href={isHome ? item.hash : `/${item.hash}`}
            aria-current={isHome && activeId === item.id ? 'page' : undefined}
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
              className="figma-mobile-only"
              aria-current={location.pathname === portalPath ? 'page' : undefined}
              onClick={() => setMobileOpen(false)}
            >
              {portalLabel}
            </Link>
            <button
              type="button"
              className="figma-mobile-btn figma-mobile-only"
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
            className="figma-mobile-only"
            aria-current={location.pathname === '/login' ? 'page' : undefined}
            onClick={() => setMobileOpen(false)}
          >
            Login
          </Link>
        )}
      </div>

      <div className="figma-nav-right">
        {user ? (
          <>
            <button
              type="button"
              className="figma-login-btn"
              onClick={() => {
                setMobileOpen(false);
                logout();
              }}
            >
              Logout
            </button>
            <Link to={portalPath} className="figma-register-btn" onClick={() => setMobileOpen(false)}>
              {portalLabel}
            </Link>
          </>
        ) : (
          <>
            <Link to="/login" className="figma-login-btn" onClick={() => setMobileOpen(false)}>
              Login
            </Link>
            <Link to="/register" className="figma-register-btn" onClick={() => setMobileOpen(false)}>
              Register
            </Link>
          </>
        )}

        <span className="figma-nav-divider" aria-hidden="true" />
        <span className="figma-logo-astra" aria-label="ASTRA">
          <svg className="figma-astra-emblem" viewBox="150 1000 800 630" aria-hidden="true">
            <path
              fillRule="evenodd"
              d="M165 1020H510L512 1113H620V1612H510V1395H280V1612H165ZM280 1147V1307H510V1147Z"
            />
            <rect x="696" y="1110" width="92" height="92" />
            <circle cx="877" cy="1232" r="60" />
            <path d="M724 1262Q728 1238 748 1236Q760 1238 766 1252L782 1280Q790 1296 810 1300H880Q930 1300 930 1350V1612H836V1410Q836 1390 820 1380L770 1350Q760 1345 755 1335Z" />
          </svg>
          <span className="figma-astra-word">ASTRA</span>
        </span>
      </div>

      <button
        type="button"
        className="figma-menu-btn"
        id="menu"
        aria-expanded={mobileOpen}
        aria-controls="figma-links"
        onClick={() => setMobileOpen((prev) => !prev)}
      >
        {mobileOpen ? 'Close' : 'Menu'}
      </button>
    </nav>
  );
}
