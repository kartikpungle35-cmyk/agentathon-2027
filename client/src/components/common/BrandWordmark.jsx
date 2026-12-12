import { Link } from 'react-router-dom';

export default function BrandWordmark({ onClick }) {
  return (
    <Link to="/" className="brand-wordmark" onClick={onClick} aria-label="AGENTATHON Home">
      AGENTAT<span>HON.</span>
    </Link>
  );
}
