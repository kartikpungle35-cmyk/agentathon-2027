import { useEvent } from '../../context/EventContext';
import { useReveal } from '../../hooks/useReveal';

export default function StructureAndEvalSection() {
  const { settings } = useEvent();
  const revealRef = useReveal();

  return (
    <section className="section-black" id="evaluation" ref={revealRef} data-reveal="">
      <div className="container">
        <div className="split-band">
          {/* 05 — EVENT STRUCTURE */}
          <div className="split-half split-half-left" id="structure">
            <span className="eyebrow">05 — EVENT STRUCTURE</span>
            <h2 className="section-title-display" style={{ color: 'var(--paper)' }}>
              FROM IDEA TO
              <br />
              INTELLIGENT AGENT.
            </h2>

            <div className="structure-phases">
              <div>
                <div className="phase-label-row">
                  <span>01 / ROUND ONE</span>
                  <span className="badge-mono badge-online">ONLINE</span>
                </div>
                <h3 className="phase-title">THE PROPOSAL</h3>
                <p className="phase-date">Around 15 January 2027</p>
                <p className="phase-note">Submit your approach.</p>
              </div>

              <div>
                <div className="phase-label-row">
                  <span>02 / FINAL ROUND</span>
                  <span className="badge-mono badge-offline">OFFLINE</span>
                </div>
                <h3 className="phase-title">THE BUILD</h3>
                <p className="phase-date">26–28 January 2027 (Tentative)</p>
                <p className="phase-note">One-day final hackathon. Present your solution.</p>
              </div>
            </div>
          </div>

          {/* 06 — EVALUATION */}
          <div className="split-half split-half-right">
            <span className="eyebrow">06 — EVALUATION</span>
            <h2 className="section-title-display">
              <span style={{ color: 'var(--paper)', display: 'block' }}>WE DON&apos;T JUST JUDGE THE IDEA.</span>
              <span style={{ color: 'var(--orange)', display: 'block' }}>WE TEST THE AGENT.</span>
            </h2>

            <div className="eval-cols">
              <div>
                <h3 className="eval-col-title">AI AGENT PERFORMANCE</h3>
                <ul className="eval-list">
                  <li>Reasoning</li>
                  <li>Decision-making</li>
                  <li>Autonomy</li>
                </ul>
              </div>
              <div>
                <h3 className="eval-col-title">HUMAN EVALUATION</h3>
                <ul className="eval-list">
                  <li>Innovation</li>
                  <li>Creativity</li>
                  <li>Practical Usefulness</li>
                </ul>
              </div>
            </div>

            <div style={{ marginTop: '20px' }}>
              <span className="placeholder-tag">Weightages: {settings.judgingWeightageNote}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
