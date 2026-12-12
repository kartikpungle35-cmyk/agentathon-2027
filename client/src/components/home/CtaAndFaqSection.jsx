import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAQ_ITEMS } from '../../config/eventConfig';
import { useReveal } from '../../hooks/useReveal';
import { assetUrl } from '../../utils/assetPath';

export default function CtaAndFaqSection() {
  const [faqVisible, setFaqVisible] = useState(true);
  const [openIndex, setOpenIndex] = useState(0);
  const revealRef = useReveal();

  const handleViewFaq = () => {
    setFaqVisible(true);
    setTimeout(() => {
      const target = document.querySelector('#faq-list');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  };

  return (
    <section id="faq" ref={revealRef} data-reveal="">
      {/* Exact Mockup Penultimate Split: Signal Orange CTA (Left) + Warm Paper FAQ Card (Right) */}
      <div className="cta-faq-split">
        <div className="cta-orange-panel">
          <div
            className="cta-orange-bg"
            style={{ backgroundImage: `url(${assetUrl('brutalist-architecture.jpg')})` }}
            aria-hidden="true"
          />
          <div className="cta-orange-copy">
            <span className="eyebrow eyebrow-dark">11 — READY TO BUILD?</span>
            <h2 className="cta-orange-headline">
              STOP EXPERIMENTING WITH PROMPTS.
              <br />
              START BUILDING AGENTS.
            </h2>
            <p className="cta-orange-sub">
              Bring your ideas. Build intelligent systems. Solve real problems.
            </p>
          </div>
          <div className="cta-orange-action">
            <Link to="/register" className="btn btn-black">
              REGISTER YOUR TEAM →
            </Link>
          </div>
        </div>

        <div className="faq-paper-panel">
          <svg
            className="faq-question-watermark"
            width="135"
            height="170"
            viewBox="0 0 110 140"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M25 40C25 20 40 10 58 10C78 10 92 22 92 41C92 58 76 66 64 75C58 79 56 85 56 95H42C42 79 47 71 57 63C68 54 76 50 76 40C76 29 68 23 57 23C46 23 40 30 40 40H25ZM41 110H58V128H41V110Z"
              stroke="#111111"
              strokeWidth="2.5"
            />
          </svg>

          <span className="eyebrow">12 — FAQ</span>
          <h2 className="section-title-display" style={{ fontSize: 'clamp(26px, 2.5vw, 34px)', marginBottom: '10px' }}>
            HAVE QUESTIONS?
          </h2>
          <p style={{ fontSize: '13.5px', color: '#2c2b28', margin: '0 0 18px', maxWidth: '280px' }}>
            Find answers to common queries about AGENTATHON.
          </p>
          <div>
            <button type="button" className="inline-action-link" onClick={handleViewFaq}>
              {faqVisible ? 'Browse Answers ↓' : 'View FAQ →'}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable FAQ Accordion */}
      {faqVisible && (
        <div className="faq-accordion-section" id="faq-list">
          <div className="container">
            <div className="faq-grid">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.q} className="faq-item">
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                    {isOpen && <div className="faq-answer">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
