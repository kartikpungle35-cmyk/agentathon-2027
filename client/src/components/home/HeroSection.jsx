import { Link } from 'react-router-dom';
import { Calendar, Globe, Layers, Play, Users } from 'lucide-react';
import { assetUrl } from '../../utils/assetPath';

export default function HeroSection() {
  const scrollToChallenge = () => {
    const el = document.querySelector('#challenge');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-section" id="top">
      <div className="hero-bg-grid" aria-hidden="true" />

      {/* Stepped Signal Orange Geometric Mosaic matching the reference artwork */}
      <svg
        className="hero-pixel-mosaic"
        viewBox="0 0 540 600"
        preserveAspectRatio="xMaxYMid slice"
        aria-hidden="true"
      >
        {/* Top-right stepped mosaic accent */}
        <g fill="#FF6038" opacity="0.92">
          <rect x="440" y="0" width="50" height="50" />
          <rect x="490" y="0" width="50" height="50" opacity="0.6" />
          <rect x="390" y="50" width="50" height="50" />
          <rect x="440" y="50" width="50" height="50" opacity="0.5" />
          <rect x="490" y="50" width="50" height="50" />
          <rect x="440" y="100" width="50" height="50" />
          <rect x="340" y="100" width="50" height="50" opacity="0.7" />
        </g>

        {/* Bottom-right diagonal stepped grid */}
        <g fill="#FF6038">
          <rect x="490" y="340" width="50" height="50" opacity="0.45" />
          <rect x="440" y="390" width="50" height="50" />
          <rect x="490" y="390" width="50" height="50" opacity="0.75" />
          <rect x="390" y="440" width="50" height="50" />
          <rect x="440" y="440" width="50" height="50" opacity="0.45" />
          <rect x="490" y="440" width="50" height="50" />
          <rect x="340" y="490" width="50" height="50" />
          <rect x="390" y="490" width="50" height="50" opacity="0.65" />
          <rect x="440" y="490" width="50" height="50" />
          <rect x="290" y="540" width="50" height="50" />
          <rect x="340" y="540" width="50" height="50" opacity="0.45" />
          <rect x="390" y="540" width="50" height="50" />
          <rect x="440" y="540" width="50" height="50" opacity="0.85" />
          <rect x="490" y="540" width="50" height="50" />
        </g>

        {/* Subtle geometric hairline rays */}
        <g stroke="#FF6038" strokeWidth="1" opacity="0.32" fill="none">
          <line x1="120" y1="0" x2="540" y2="380" />
          <line x1="210" y1="0" x2="540" y2="280" />
          <line x1="80" y1="590" x2="520" y2="140" />
        </g>
      </svg>

      <div className="container hero-grid">
        <div className="hero-left">
          <p className="hero-year hero-stagger-1">2027</p>
          <p className="hero-kicker hero-stagger-1">
            OPEN INNOVATION
            <br />
            HACKATHON
          </p>

          <h1 className="hero-headline hero-stagger-2">
            <span className="line-paper">DON&apos;T JUST USE AI.</span>
            <span className="line-orange">BUILD AGENTS.</span>
          </h1>

          <p className="hero-subtitle hero-stagger-3">
            An open-innovation hackathon challenging students to design intelligent AI agents that
            reason, make decisions and solve real-world problems.
          </p>

          <div className="hero-ctas hero-stagger-4">
            <Link to="/register" className="btn btn-orange">
              REGISTER YOUR TEAM →
            </Link>
            <button type="button" className="btn btn-outline-light" onClick={scrollToChallenge}>
              <Play size={13} /> EXPLORE THE CHALLENGE
            </button>
          </div>
        </div>

        <div className="hero-visual hero-stagger-3">
          <div className="hero-sculpture-wrap">
            <svg className="hero-orbit-svg" viewBox="0 0 500 560" fill="none" aria-hidden="true">
              <g className="hero-orbit-arc" opacity="0.45">
                <circle cx="250" cy="270" r="215" stroke="#FF6038" strokeWidth="1" strokeDasharray="8 10" />
                <circle cx="250" cy="270" r="175" stroke="#F4F0E8" strokeWidth="0.7" opacity="0.35" />
              </g>
              <line x1="25" y1="110" x2="470" y2="410" stroke="#FF6038" strokeWidth="0.9" opacity="0.45" />
              <line x1="90" y1="490" x2="450" y2="70" stroke="#FF6038" strokeWidth="0.8" opacity="0.35" />
            </svg>

            <img
              src={assetUrl('hero-sculpture.jpg')}
              alt="Classical sculpture wearing a translucent Signal Orange architectural visor representing AI Agent intelligence"
              className="hero-sculpture-img"
            />

            <div className="hero-mantra" aria-hidden="true">
              <div>THINK.</div>
              <div>BUILD.</div>
              <div>AUTOMATE.</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4-cell Architectural Metadata Strip */}
      <div className="hero-meta-strip">
        <div className="container">
          <div className="hero-meta-grid">
            <div className="hero-meta-cell">
              <Layers size={18} strokeWidth={1.6} />
              <span>2 PHASES</span>
            </div>
            <div className="hero-meta-cell">
              <Globe size={18} strokeWidth={1.6} />
              <span>ONLINE + OFFLINE</span>
            </div>
            <div className="hero-meta-cell">
              <Calendar size={18} strokeWidth={1.6} />
              <span>JANUARY 2027</span>
            </div>
            <div className="hero-meta-cell">
              <Users size={18} strokeWidth={1.6} />
              <span>TEAM BASED</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
