import { useReveal } from '../../hooks/useReveal';

const PILLARS = [
  {
    title: 'Build intelligent systems.',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M9.5 3a3.5 3.5 0 0 0-3.4 4.3A3.5 3.5 0 0 0 5 14a3.5 3.5 0 0 0 4.5 5V3Z" />
        <path d="M14.5 3a3.5 3.5 0 0 1 3.4 4.3A3.5 3.5 0 0 1 19 14a3.5 3.5 0 0 1-4.5 5V3Z" />
        <path d="M9.5 8.5h-2M9.5 13.5H7M14.5 8.5h2M14.5 13.5H17" />
      </svg>
    )
  },
  {
    title: 'Explore autonomous workflows.',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <polygon points="12 2 17 5 17 11 12 14 7 11 7 5" fill="rgba(88, 200, 255, 0.22)" />
        <polygon points="6.5 12 11.5 15 11.5 21 6.5 24 1.5 21 1.5 15" transform="translate(0,-2)" />
        <polygon points="17.5 12 22.5 15 22.5 21 17.5 24 12.5 21 12.5 15" transform="translate(0,-2)" />
      </svg>
    )
  },
  {
    title: 'Solve real-world problems.',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <line x1="12" y1="2" x2="12" y2="22" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <line x1="5" y1="5" x2="19" y2="19" />
        <line x1="19" y1="5" x2="5" y2="19" />
      </svg>
    )
  },
  {
    title: 'Turn ideas into impact.',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2" />
      </svg>
    )
  }
];

export default function WhySection() {
  const revealRef = useReveal();

  return (
    <section className="astra-why" id="why" ref={revealRef} data-reveal="">
      <div className="container">
        <div className="astra-why-layout">
          <div>
            <span className="astra-glass-pill">WHY AGENTATHON?</span>
            <h2 className="astra-section-heading">
              BEYOND PROMPTS.
              <br />
              <span className="astra-blue-grad">BEYOND APPLICATIONS.</span>
            </h2>
            <p style={{ margin: '14px 0 0', fontSize: '14.5px', color: 'var(--concrete)', maxWidth: '390px' }}>
              Explore autonomous workflows, solve domain-specific challenges and turn ideas into
              working AI agents.
            </p>
          </div>

          <div className="astra-why-pillars">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="astra-why-pillar">
                <div className="astra-why-pillar-icon">{pillar.icon}</div>
                <p>{pillar.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
