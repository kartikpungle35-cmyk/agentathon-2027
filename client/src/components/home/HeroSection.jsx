import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { assetUrl } from '../../utils/assetPath';

export default function HeroSection() {
  const location = useLocation();
  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasSectionTarget = Boolean(location.hash || location.state?.scrollTo);
  const skipIntro = prefersReduced || hasSectionTarget;

  const [showLoad, setShowLoad] = useState(!skipIntro);
  const rootRef = useRef(null);
  const imaRef = useRef(null);
  const imbRef = useRef(null);
  const pbRef = useRef(null);

  useEffect(() => {
    if (skipIntro) {
      setShowLoad(false);
      return undefined;
    }

    const navEl = document.querySelector('.comic-nav-home');
    let onMove = null;

    const ctx = gsap.context(() => {
      gsap.set('.comic-m span', { yPercent: 110 });
      gsap.set(['#comic-issue', '#comic-say', '#comic-cta', '#comic-chip', '#comic-bub'], {
        opacity: 0,
        y: 14
      });
      if (navEl) {
        gsap.set(navEl, { opacity: 0, y: 14 });
      }
      gsap.set(['#comic-pa', '#comic-pb', '#comic-pc'], { clipPath: 'inset(0 100% 0 0)' });
      gsap.set([imaRef.current, imbRef.current], { scale: 1.2 });
      if (pbRef.current) {
        gsap.set(pbRef.current, { rotation: -1.6 });
      }

      const tl = gsap.timeline({
        onComplete: () => setShowLoad(false)
      });

      tl.from('.comic-load b', { scale: 1.25, opacity: 0, duration: 0.5, ease: 'back.out(2)' })
        .to(
          '.comic-load',
          { clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)', duration: 0.8, ease: 'power4.inOut' },
          '+=0.3'
        )
        .to('#comic-pa', { clipPath: 'inset(0 0% 0 0)', duration: 0.9, ease: 'power4.inOut' }, '<0.25')
        .to(imaRef.current, { scale: 1, duration: 2.2, ease: 'power3.out' }, '<')
        .to('#comic-pb', { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: 'power4.inOut' }, '<0.3')
        .to(imbRef.current, { scale: 1, duration: 1.8, ease: 'power3.out' }, '<')
        .to('#comic-pc', { clipPath: 'inset(0 0% 0 0)', duration: 0.6, ease: 'power4.inOut' }, '<0.2')
        .to('#comic-issue', { opacity: 1, y: 0, duration: 0.5 }, '<-0.3')
        .to('.comic-m span', { yPercent: 0, duration: 0.9, stagger: 0.12, ease: 'power4.out' }, '<0.1')
        .to(['#comic-say', '#comic-cta'], { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, '<0.4')
        .to(
          ['#comic-bub', '#comic-chip'],
          { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(3)', stagger: 0.1 },
          '<0.1'
        );

      if (navEl) {
        tl.to(navEl, { opacity: 1, y: 0, duration: 0.6, clearProps: 'opacity,transform' }, '<');
      }

      if (
        window.matchMedia('(pointer: fine)').matches &&
        imaRef.current &&
        imbRef.current &&
        pbRef.current
      ) {
        const qa = gsap.quickTo(imaRef.current, 'x', { duration: 1.2, ease: 'power3' });
        const qb = gsap.quickTo(imbRef.current, 'x', { duration: 1.2, ease: 'power3' });
        const qc = gsap.quickTo(pbRef.current, 'x', { duration: 1.2, ease: 'power3' });
        onMove = (e) => {
          const x = e.clientX / window.innerWidth - 0.5;
          qa(x * -18);
          qb(x * 14);
          qc(x * -10);
        };
        window.addEventListener('pointermove', onMove, { passive: true });
      }
    }, rootRef);

    return () => {
      if (onMove) {
        window.removeEventListener('pointermove', onMove);
      }
      ctx.revert();
      if (navEl) {
        gsap.set(navEl, { clearProps: 'opacity,transform' });
      }
    };
  }, [skipIntro]);

  return (
    <div
      className="comic-front-root"
      ref={rootRef}
      style={{
        '--comic-art': `url("${assetUrl('comic-hero-art.jpg')}")`,
        '--comic-face': `url("${assetUrl('comic-faceoff.jpg')}")`,
        '--comic-med': `url("${assetUrl('comic-badge.jpg')}")`
      }}
    >
      {showLoad && (
        <div className="comic-load" aria-hidden="true">
          <b>
            AGENTAT<span>HON.</span>
          </b>
        </div>
      )}

      <header className="comic-hero" id="home">
        <div className="comic-txt">
          <div className="comic-issue" id="comic-issue">
            <i />
            Agentathon 2027
          </div>
          <h1 aria-label="Don’t just use AI. Build agents.">
            <span className="comic-m">
              <span className="comic-l1">Don’t just use AI.</span>
            </span>
            <span className="comic-m">
              <span className="comic-l2">Build agents.</span>
            </span>
          </h1>
          <div className="comic-say" id="comic-say">
            <b>Build. Innovate. Transform.</b>
            <span>The next generation of autonomous intelligence starts here.</span>
          </div>
          <div className="comic-ctaw" id="comic-cta">
            <Link className="comic-cta" to="/register">
              <span>Register Your Team</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 12h17M14 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="comic-board" id="comic-board">
          <div
            className="comic-pn comic-pa"
            id="comic-pa"
            role="img"
            aria-label="Three armored robots in front of a planet"
          >
            <div className="comic-im" ref={imaRef} />
            <i className="comic-eye b" style={{ left: '38.5%', top: '63%' }} />
            <i className="comic-eye b" style={{ left: '54.5%', top: '61.7%' }} />
            <i className="comic-eye r" style={{ left: '77.8%', top: '45.8%' }} />
            <i className="comic-eye r" style={{ left: '86.2%', top: '43.8%' }} />
            <i className="comic-eye b" style={{ left: '13.5%', top: '48.7%' }} />
            <i className="comic-eye b" style={{ left: '22.2%', top: '47.4%' }} />
            <span className="comic-tag">Chapter 01</span>
          </div>

          <div className="comic-bub" id="comic-bub">
            Ready to build?
          </div>

          <div
            className="comic-pn comic-pb"
            id="comic-pb"
            ref={pbRef}
            role="img"
            aria-label="Two robots facing each other"
          >
            <div className="comic-im" ref={imbRef} />
          </div>

          <div className="comic-pn comic-pc" id="comic-pc" role="img" aria-label="Robot emblem badge">
            <div className="comic-im" />
          </div>

          <span className="comic-chip" id="comic-chip">
            Team up
          </span>
        </div>
      </header>

      <section className="comic-vision" id="vision">
        <p>Vision</p>
        <h2>
          A hackathon for
          <br />
          <span className="comic-vision-accent">the next generation</span>
        </h2>
      </section>
    </div>
  );
}
