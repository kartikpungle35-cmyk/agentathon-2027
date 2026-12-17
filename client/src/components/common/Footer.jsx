import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEvent } from '../../context/EventContext';
import BrandWordmark from './BrandWordmark';

export default function Footer() {
  const { settings } = useEvent();
  const location = useLocation();
  const navigate = useNavigate();

  const goHash = (e, hash) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: hash } });
      return;
    }
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <BrandWordmark />
            <p className="footer-tagline">Don&apos;t just use AI. Build Agents.</p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#about" onClick={(e) => goHash(e, '#about')}>About</a>
            <span>|</span>
            <a href="#challenge" onClick={(e) => goHash(e, '#challenge')}>Challenge</a>
            <span>|</span>
            <a href="#domains" onClick={(e) => goHash(e, '#domains')}>Domains</a>
            <span>|</span>
            <a href="#timeline" onClick={(e) => goHash(e, '#timeline')}>Timeline</a>
            <span>|</span>
            <a href="#faq" onClick={(e) => goHash(e, '#faq')}>FAQ</a>
            <span>|</span>
            <a href="#contact" onClick={(e) => goHash(e, '#contact')}>Contact</a>
            <span>|</span>
            <Link to="/shortlist">Shortlist</Link>
            <span>|</span>
            <Link to="/results">Results</Link>
          </nav>

          <div className="footer-socials" aria-label="Event links">
            <a
              href="#contact"
              onClick={(e) => goHash(e, '#contact')}
              className="footer-social-link"
              title="Community Channel — Contact Team"
              aria-label="Community Contact"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M9 12h.01M15 12h.01M7.5 7.5c2.8-1 6.2-1 9 0l1.8 7.5c-2 1.6-4.2 2.2-6.3 2.2s-4.3-.6-6.3-2.2L7.5 7.5z" />
              </svg>
            </a>
            <a
              href="#contact"
              onClick={(e) => goHash(e, '#contact')}
              className="footer-social-link"
              title="LinkedIn Inquiry"
              aria-label="LinkedIn"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A1.97 1.97 0 1 0 5.25 7.44A1.97 1.97 0 1 0 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.21 8.22C14.37 8.22 13.45 9.23 12.97 9.97V8.5H9.6C9.64 9.48 9.6 19.5 9.6 19.5H12.97V13.36C12.97 13.02 13 12.69 13.1 12.45C13.37 11.78 13.97 11.09 14.99 11.09C16.33 11.09 16.97 12.11 16.97 13.6V19.5H20.34L20.44 13.02Z" />
              </svg>
            </a>
            <Link to="/register" className="footer-social-link" title="Register Team" aria-label="Register">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="footer-org">
            <div style={{ marginBottom: '4px' }}>Organized by</div>
            <span className="placeholder-tag">{settings.hostOrganization}</span>
          </div>
        </div>
      </div>

      <div className="footer-wordmark-band" aria-hidden="true">
        <span style={{ color: 'var(--cyan)', fontFamily: 'var(--font-mono)', paddingLeft: '14px', fontSize: '18px' }}>
          +
        </span>
        <div className="footer-huge-text">AGENTATHON</div>
        <span style={{ color: 'var(--cyan)', fontFamily: 'var(--font-mono)', paddingRight: '14px', fontSize: '18px' }}>
          ↗
        </span>
      </div>
    </footer>
  );
}
