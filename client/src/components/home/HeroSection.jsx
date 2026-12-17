import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { assetUrl } from '../../utils/assetPath';

export default function HeroSection() {
  const heroRef = useRef(null);
  const emblemRef = useRef(null);
  const optimusRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let onMove = null;
    const ctx = gsap.context(() => {
      gsap.from('.figma-hero-stagger', {
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'opacity,transform'
      });

      if (
        window.matchMedia('(pointer: fine)').matches &&
        optimusRef.current &&
        emblemRef.current
      ) {
        const qOpt = gsap.quickTo(optimusRef.current, 'x', { duration: 1.1, ease: 'power3' });
        const qEmb = gsap.quickTo(emblemRef.current, 'x', { duration: 1.2, ease: 'power3' });
        onMove = (e) => {
          const x = e.clientX / window.innerWidth - 0.5;
          qOpt(x * -14);
          qEmb(x * 10);
        };
        window.addEventListener('pointermove', onMove, { passive: true });
      }
    }, heroRef);

    return () => {
      if (onMove) window.removeEventListener('pointermove', onMove);
      ctx.revert();
    };
  }, []);

  return (
    <header className="figma-hero" id="home" ref={heroRef}>
      <img
        src={assetUrl('figma-hp-bg.png')}
        alt=""
        aria-hidden="true"
        className="figma-hero-bg"
      />

      <div className="figma-autobot-emblem" ref={emblemRef} aria-hidden="true">
        <img src={assetUrl('figma-autobot-emblem.png')} alt="" />
      </div>

      <div className="figma-optimus" aria-hidden="true">
        <img ref={optimusRef} src={assetUrl('figma-optimus-prime.png')} alt="" />
      </div>

      <div className="figma-hud-1" aria-hidden="true">
        <div className="figma-hud-bars" />
      </div>

      <div className="figma-hud-2" aria-hidden="true">
        <div className="figma-hud-bars" />
      </div>

      <div className="figma-hero-copy">
        <div className="figma-badge-2027 figma-hero-stagger">AGENTATHON 2027</div>

        <p className="figma-kicker figma-hero-stagger">DON’T JUST USE AI.</p>

        <h1 className="figma-h1 figma-hero-stagger" aria-label="BUILD AGENTS.">
          <span className="figma-h1-line">
            <span className="figma-h1-grad">BUILD</span>
          </span>
          <span className="figma-h1-line">
            <span className="figma-h1-grad">AGENTS</span>
            <span className="figma-h1-dot" aria-hidden="true" />
          </span>
        </h1>

        <p className="figma-sub-bold figma-hero-stagger">Build. Innovate. Transform.</p>
        <p className="figma-sub-desc figma-hero-stagger">
          The next generation of autonomous intelligence starts here.
        </p>

        <Link to="/register" className="figma-cta-register figma-hero-stagger">
          <span>REGISTER YOUR TEAM</span>
          <img src={assetUrl('figma-arrow.svg')} alt="" aria-hidden="true" width="20" height="20" />
        </Link>
      </div>

      <Link to="/register" className="figma-teamup-btn">
        TEAM UP
      </Link>
    </header>
  );
}
