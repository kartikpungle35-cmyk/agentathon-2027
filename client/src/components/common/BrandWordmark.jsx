import { Link } from 'react-router-dom';

export default function BrandWordmark({ onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="AGENTATHON Home"
      style={{
        fontFamily: 'var(--font-display-comic)',
        fontStyle: 'italic',
        fontWeight: 800,
        fontSize: '23px',
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        display: 'inline-flex',
        alignItems: 'baseline',
        color: '#F4F9FF'
      }}
    >
      AGENTAT<span style={{ color: '#47AEFF' }}>HON.</span>
    </Link>
  );
}
