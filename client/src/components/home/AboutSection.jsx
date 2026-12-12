import { useState } from 'react';
import { useReveal } from '../../hooks/useReveal';

const CARDS = [
  {
    num: '01',
    title: 'REASON',
    desc: 'Understand the task.',
    art: (
      <svg width="96" height="96" viewBox="0 0 100 100" fill="none" aria-hidden="true">
        <polygon points="50,12 86,32 86,70 50,90 14,70 14,32" stroke="#D7D5CE" strokeWidth="1.2" opacity="0.7" />
        <polyline points="14,32 50,52 86,32" stroke="#D7D5CE" strokeWidth="1.2" opacity="0.7" />
        <line x1="50" y1="52" x2="50" y2="90" stroke="#D7D5CE" strokeWidth="1.2" opacity="0.7" />
        <line x1="50" y1="12" x2="50" y2="52" stroke="#FF6038" strokeWidth="1" opacity="0.55" strokeDasharray="3 3" />
        <polyline points="14,70 50,50 86,70" stroke="#D7D5CE" strokeWidth="0.9" opacity="0.35" />
      </svg>
    )
  },
  {
    num: '02',
    title: 'DECIDE',
    desc: 'Choose the next action.',
    art: (
      <svg width="96" height="96" viewBox="0 0 100 100" fill="none" aria-hidden="true">
        {Array.from({ length: 16 }).map((_, idx) => {
          const angle = (idx * Math.PI) / 8;
          const x2 = 50 + Math.cos(angle) * 40;
          const y2 = 50 + Math.sin(angle) * 40;
          return (
            <line
              key={idx}
              x1="50"
              y1="50"
              x2={x2}
              y2={y2}
              stroke={idx % 2 === 0 ? '#FF6038' : '#D7D5CE'}
              strokeWidth="1.15"
              opacity={idx % 2 === 0 ? '0.9' : '0.45'}
            />
          );
        })}
        <circle cx="50" cy="50" r="4" fill="#FF6038" />
      </svg>
    )
  },
  {
    num: '03',
    title: 'EXECUTE',
    desc: 'Complete the objective.',
    art: (
      <svg width="96" height="96" viewBox="0 0 100 100" fill="none" aria-hidden="true">
        {[24, 38, 52, 66, 78].map((cy, i) => (
          <ellipse
            key={cy}
            cx="50"
            cy={cy}
            rx="34"
            ry="13"
            stroke={i === 2 ? '#FF6038' : '#D7D5CE'}
            strokeWidth="1.15"
            opacity={i === 2 ? '0.9' : '0.55'}
          />
        ))}
      </svg>
    )
  }
];

export default function AboutSection() {
  const [expanded, setExpanded] = useState(false);
  const revealRef = useReveal();

  return (
    <section className="section-paper about-section" id="about" ref={revealRef} data-reveal="">
      <div className="container">
        <div className="about-layout">
          <div className="about-copy">
            <span className="eyebrow">01 — ABOUT AGENTATHON</span>
            <h2 className="section-title-display">
              WHAT IF AI DID MORE THAN ANSWER?
            </h2>
            <p className="about-body">
              AGENTATHON is an open-innovation hackathon where students move beyond conventional AI
              applications to build autonomous intelligent agents.
            </p>
            <button
              type="button"
              className="inline-action-link"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
            >
              {expanded ? 'Show Less ↑' : 'Know More →'}
            </button>

            {expanded && (
              <div className="about-expanded">
                Instead of building static one-shot prompt interfaces, participating teams architect
                goal-directed AI systems capable of perceiving context, reasoning through intermediate
                constraints, selecting tools, and completing measurable real-world tasks across two
                structured phases in January 2027.
              </div>
            )}
          </div>

          <div className="about-cards">
            {CARDS.map((card) => (
              <article key={card.num} className="about-card">
                <div>
                  <div className="about-card-num">{card.num}</div>
                  <h3 className="about-card-title">{card.title}</h3>
                  <p className="about-card-desc">{card.desc}</p>
                </div>
                <div className="about-card-art">{card.art}</div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
