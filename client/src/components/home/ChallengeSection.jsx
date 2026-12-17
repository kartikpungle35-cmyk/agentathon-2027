import { useState } from 'react';
import { CheckCircle2, Compass, Wrench, MessageSquareDot } from 'lucide-react';
import { COMPARISON_ROWS } from '../../config/eventConfig';
import { useReveal } from '../../hooks/useReveal';
import { assetUrl } from '../../utils/assetPath';

const CHECKLIST_ITEMS = [
  {
    label: 'Work towards a goal',
    stage: 'goal',
    Icon: CheckCircle2
  },
  {
    label: 'Plan and execute tasks',
    stage: 'plan',
    Icon: Compass
  },
  {
    label: 'Interact with tools',
    stage: 'act',
    Icon: Wrench
  },
  {
    label: 'Make decisions',
    stage: 'reason',
    Icon: MessageSquareDot
  }
];

const STAGE_COPY = {
  goal: 'USER GOAL: The agent receives an end-state objective rather than step-by-step manual instructions.',
  reason: 'DECISION & REASONING: Evaluates environment state, context constraints, and gaps before taking action.',
  plan: 'PLAN & EXECUTE: Decomposes complex objectives into verifiable sub-tasks and fallback branches.',
  act: 'TOOL INTERACTION: Invokes APIs, databases, and external workflows to produce verifiable outcomes.'
};

export default function ChallengeSection() {
  const [activeStage, setActiveStage] = useState('goal');
  const [showCompare, setShowCompare] = useState(false);
  const revealRef = useReveal();

  return (
    <section className="astra-challenge" id="challenge" ref={revealRef} data-reveal="">
      <img
        src={assetUrl('astra-challenge-mecha.jpg')}
        alt=""
        aria-hidden="true"
        className="astra-challenge-bg"
      />
      <div className="astra-challenge-scrim" aria-hidden="true" />

      <div className="container">
        <div className="astra-challenge-inner">
          <span className="astra-light-pill">THE CHALLENGE</span>

          <h2 className="astra-challenge-h2">
            THE CHALLENGE
            <br />
            IS NOT TO BUILD AN APP.
            <br />
            <span className="astra-light-blue-grad">IT&apos;S TO BUILD AN AGENT.</span>
          </h2>

          <p className="astra-challenge-lead">
            <strong>Design. Plan. Implement.</strong>
            Turn ideas into intelligent agents.
          </p>

          <div className="astra-checklist-card" role="list" aria-label="Core AI Agent capabilities">
            {CHECKLIST_ITEMS.map(({ label, stage, Icon }) => {
              const isActive = activeStage === stage;
              return (
                <button
                  key={stage}
                  type="button"
                  role="listitem"
                  className={`astra-check-row ${isActive ? 'active' : ''}`}
                  onMouseEnter={() => setActiveStage(stage)}
                  onClick={() => setActiveStage(stage)}
                >
                  <span className="astra-check-icon" aria-hidden="true">
                    <Icon size={15} strokeWidth={2.2} />
                  </span>
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <div className="astra-stage-detail">{STAGE_COPY[activeStage]}</div>

          <div style={{ marginTop: '16px' }}>
            <button
              type="button"
              className="inline-action-link"
              style={{ color: '#1668E3' }}
              onClick={() => setShowCompare((prev) => !prev)}
              aria-expanded={showCompare}
            >
              {showCompare ? 'Hide Architecture Breakdown ↑' : 'Compare Conventional App vs AI Agent →'}
            </button>
          </div>
        </div>

        {showCompare && (
          <div className="astra-challenge-compare-wrap">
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

            <div className="agent-diagram-card">
              <svg className="diagram-star" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
              </svg>

              <div
                className="diagram-goal-box"
                onMouseEnter={() => setActiveStage('goal')}
                onClick={() => setActiveStage('goal')}
                style={{ cursor: 'pointer', outline: activeStage === 'goal' ? '2px solid var(--cyan)' : 'none' }}
              >
                <div className="diagram-goal-title">USER GOAL</div>
                <div className="diagram-goal-sub">Define the objective</div>
              </div>

              <svg className="diagram-svg-connectors" viewBox="0 0 360 40" preserveAspectRatio="none" aria-hidden="true">
                <path d="M180 0 V18 H60 V40" stroke="rgba(160, 215, 255, 0.48)" strokeWidth="1.2" fill="none" />
                <path d="M180 0 V40" stroke="#58C8FF" strokeWidth="1.5" fill="none" />
                <path d="M180 18 H300 V40" stroke="rgba(160, 215, 255, 0.48)" strokeWidth="1.2" fill="none" />
              </svg>

              <div className="diagram-nodes-row">
                {['reason', 'plan', 'act'].map((node) => (
                  <button
                    key={node}
                    type="button"
                    className={`diagram-node-btn ${activeStage === node ? 'active' : ''}`}
                    onClick={() => setActiveStage(node)}
                    onMouseEnter={() => setActiveStage(node)}
                  >
                    {node.toUpperCase()}
                  </button>
                ))}
              </div>

              <svg className="diagram-svg-connectors" viewBox="0 0 360 40" preserveAspectRatio="none" aria-hidden="true">
                <path d="M60 0 V20 H180 V40" stroke="rgba(160, 215, 255, 0.48)" strokeWidth="1.2" fill="none" />
                <path d="M180 0 V40" stroke="#58C8FF" strokeWidth="1.5" fill="none" />
                <path d="M300 0 V20 H180" stroke="rgba(160, 215, 255, 0.48)" strokeWidth="1.2" fill="none" />
              </svg>

              <div className="diagram-outcome-box">REAL-WORLD OUTCOME</div>

              <div className="diagram-caption">{STAGE_COPY[activeStage]}</div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
