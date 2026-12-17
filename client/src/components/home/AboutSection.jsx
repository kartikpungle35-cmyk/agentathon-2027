import { useReveal } from '../../hooks/useReveal';
import { assetUrl } from '../../utils/assetPath';

const ABOUT_CARDS = [
  {
    title: 'REASON',
    lines: ['Understand', 'the task.'],
    icon: 'figma-about-icon-reason.svg'
  },
  {
    title: 'DECIDE',
    lines: ['Choose the', 'next action.'],
    icon: 'figma-about-icon-decide.svg'
  },
  {
    title: 'EXECUTE',
    lines: ['Complete the', 'objective.'],
    icon: 'figma-about-icon-execute.svg'
  }
];

export default function AboutSection() {
  const revealRef = useReveal();

  return (
    <section className="figma-about" id="about" aria-labelledby="about-heading">
      <div className="figma-about-bg-wrap" aria-hidden="true">
        <img src={assetUrl('figma-about-bg.png')} alt="" className="figma-about-bg" />
      </div>

      <div className="figma-about-scrim" aria-hidden="true" />

      <div className="figma-about-content" ref={revealRef} data-reveal="">
        <div className="figma-about-pill">ABOUT AGENTATHON</div>

        <h2 className="figma-about-h2" id="about-heading">
          <span className="figma-about-h2-line1">WHAT IF AI</span>
          <span className="figma-about-h2-line2">DID MORE THAN</span>
          <span className="figma-about-h2-line3">ANSWER?</span>
        </h2>

        <p className="figma-about-sub">
          <span>A hackathon to build real-world</span>{' '}
          <span>AI agents that think, act and solve.</span>
        </p>

        <div className="figma-about-cards">
          {ABOUT_CARDS.map((card) => (
            <article key={card.title} className="figma-about-card">
              <div className="figma-about-card-icon">
                <img src={assetUrl(card.icon)} alt="" width="62" height="64" />
              </div>
              <h3>{card.title}</h3>
              <p>
                <span>{card.lines[0]}</span>{' '}
                <span>{card.lines[1]}</span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
