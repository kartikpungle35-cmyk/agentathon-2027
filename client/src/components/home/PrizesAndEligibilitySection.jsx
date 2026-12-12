import { useEvent } from '../../context/EventContext';
import { useReveal } from '../../hooks/useReveal';

export default function PrizesAndEligibilitySection() {
  const { settings } = useEvent();
  const revealRef = useReveal();

  return (
    <section className="section-black" id="eligibility" ref={revealRef} data-reveal="">
      <div className="container">
        <div className="split-band">
          {/* 09 — PRIZES & RECOGNITION */}
          <div className="split-half split-half-left" id="prizes">
            <span className="eyebrow">09 — PRIZES &amp; RECOGNITION</span>
            <h2 className="section-title-display" style={{ color: 'var(--paper)' }}>
              RECOGNIZING AGENTS
              <br />
              THAT ACTUALLY WORK.
            </h2>

            <div className="tier-stack">
              <div className="tier-row">
                <div>
                  <strong>Winning &amp; Finalist Honors</strong>
                  <span>Overall top-performing autonomous agent teams</span>
                </div>
                <span className="placeholder-tag">{settings.prizePool}</span>
              </div>
              <div className="tier-row">
                <div>
                  <strong>Technical Excellence Recognition</strong>
                  <span>Evaluated for reasoning reliability, autonomy, and tool orchestration</span>
                </div>
                <span className="placeholder-tag">[Awards — Awaiting Confirmation]</span>
              </div>
              <div className="tier-row">
                <div>
                  <strong>Shortlisted &amp; Finale Certificates</strong>
                  <span>Official verification for Round 1 qualifiers and offline finalists</span>
                </div>
                <span className="badge-mono badge-offline">TWO-PHASE</span>
              </div>
            </div>
          </div>

          {/* 10 — ELIGIBILITY & PARTICIPATION */}
          <div className="split-half split-half-right">
            <span className="eyebrow">10 — ELIGIBILITY &amp; PARTICIPATION</span>
            <h2 className="section-title-display" style={{ color: 'var(--paper)' }}>
              BUILT FOR STUDENT
              <br />
              SYSTEM BUILDERS.
            </h2>

            <div className="spec-matrix">
              <div className="spec-cell">
                <div className="spec-label">ELIGIBILITY</div>
                <div className="spec-value">{settings.eligibilitySummary}</div>
              </div>
              <div className="spec-cell">
                <div className="spec-label">TEAM SIZE</div>
                <div className="spec-value">
                  <span className="placeholder-tag">{settings.teamSizePolicy}</span>
                </div>
              </div>
              <div className="spec-cell">
                <div className="spec-label">REGISTRATION FEE</div>
                <div className="spec-value">
                  <span className="placeholder-tag">{settings.registrationFee}</span>
                </div>
              </div>
              <div className="spec-cell">
                <div className="spec-label">OFFLINE FINALE VENUE</div>
                <div className="spec-value">
                  <span className="placeholder-tag">{settings.venue}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
