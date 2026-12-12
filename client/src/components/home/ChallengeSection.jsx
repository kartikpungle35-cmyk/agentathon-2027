import { useState } from 'react';
import { COMPARISON_ROWS } from '../../config/eventConfig';
import { useReveal } from '../../hooks/useReveal';

const STAGE_COPY = {
  goal: 'USER GOAL: The agent receives an end-state objective rather than step-by-step manual instructions.',
  reason: 'REASON: Evaluates environment state, context constraints, and gaps before taking action.',
  plan: 'PLAN: Decomposes complex objectives into verifiable sub-tasks and fallback branches.',
  act: 'ACT: Invokes APIs, tools, databases, and external workflows to produce verifiable outcomes.'
};

export default function ChallengeSection() {
  const [activeStage, setActiveStage] = useState('reason');
  const revealRef = useReveal();

  return (
    <section className="section-paper challenge-section" id="challenge" ref={revealRef} data-reveal="">
      <div className="container">
        <div className="challenge-layout">
          <div>
            <span className="eyebrow">03 — THE CHALLENGE</span>
            <h2 className="section-title-display">
              THE CHALLENGE
              <br />
              IS NOT TO BUILD
              <br />
              AN APP. IT&apos;S TO
              <br />
              BUILD AN AGENT.
            </h2>
          </div>

          <div>
            <table className="challenge-table">
              <thead>
                <tr>
                  <th>CONVENTIONAL AI APP</th>
                  <th>AI AGENT</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.app}
                    className={activeStage === row.stage ? 'is-active' : ''}
                    onMouseEnter={() => setActiveStage(row.stage)}
                    onClick={() => setActiveStage(row.stage)}
                  >
                    <td>{row.app}</td>
                    <td style={{ fontWeight: 600 }}>{row.agent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Interactive Agent Network Card */}
          <div className="agent-diagram-card">
            <svg className="diagram-star" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
            </svg>

            <div
              className="diagram-goal-box"
              onMouseEnter={() => setActiveStage('goal')}
              onClick={() => setActiveStage('goal')}
              style={{ cursor: 'pointer', outline: activeStage === 'goal' ? '2px solid var(--orange)' : 'none' }}
            >
              <div className="diagram-goal-title">USER GOAL</div>
              <div className="diagram-goal-sub">Define the objective</div>
            </div>

            <svg className="diagram-svg-connectors" viewBox="0 0 360 40" preserveAspectRatio="none" aria-hidden="true">
              <path d="M180 0 V18 H60 V40" stroke="rgba(244,240,232,0.42)" strokeWidth="1.2" fill="none" />
              <path d="M180 0 V40" stroke="#FF6038" strokeWidth="1.5" fill="none" className="agent-flow-line" />
              <path d="M180 18 H300 V40" stroke="rgba(244,240,232,0.42)" strokeWidth="1.2" fill="none" />
            </svg>

            <div className="diagram-nodes-row">
              {['reason', 'plan', 'act'].map((node) => (
                <button
                  key={node}
                  type="button"
                  className={`diagram-node-btn ${activeStage === node ? 'active agent-node-active' : ''}`}
                  onClick={() => setActiveStage(node)}
                  onMouseEnter={() => setActiveStage(node)}
                >
                  {node.toUpperCase()}
                </button>
              ))}
            </div>

            <svg className="diagram-svg-connectors" viewBox="0 0 360 40" preserveAspectRatio="none" aria-hidden="true">
              <path d="M60 0 V20 H180 V40" stroke="rgba(244,240,232,0.42)" strokeWidth="1.2" fill="none" />
              <path d="M180 0 V40" stroke="#FF6038" strokeWidth="1.5" fill="none" className="agent-flow-line" />
              <path d="M300 0 V20 H180" stroke="rgba(244,240,232,0.42)" strokeWidth="1.2" fill="none" />
            </svg>

            <div className="diagram-outcome-box">REAL-WORLD OUTCOME</div>

            <div className="diagram-caption">{STAGE_COPY[activeStage]}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
