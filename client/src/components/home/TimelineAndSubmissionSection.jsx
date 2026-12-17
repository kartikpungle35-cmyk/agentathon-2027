import { Link } from 'react-router-dom';
import { useEvent } from '../../context/EventContext';
import { ROUND1_STEPS } from '../../config/eventConfig';
import { useReveal } from '../../hooks/useReveal';

export default function TimelineAndSubmissionSection() {
  const { settings } = useEvent();
  const revealRef = useReveal();

  const timelineItems = [
    {
      tag: 'INTAKE',
      title: 'Team Registration',
      date: settings.registrationDeadline,
      confirmed: false,
      milestone: false
    },
    {
      tag: 'PHASE 01 / ONLINE',
      title: 'Round 1 Evaluation',
      date: 'Around 15 January 2027',
      confirmed: true,
      milestone: false
    },
    {
      tag: 'MILESTONE / SELECTION',
      title: 'Shortlist Announcement',
      date: settings.shortlistDate,
      confirmed: false,
      milestone: true,
      action: { label: 'View Shortlist Portal →', to: '/shortlist' }
    },
    {
      tag: 'PHASE 02 / OFFLINE',
      title: 'One-Day Final Hackathon',
      date: '26–28 January 2027 (Tentative)',
      confirmed: true,
      milestone: false,
      action: { label: 'Results Portal →', to: '/results' }
    }
  ];

  return (
    <div id="timeline" ref={revealRef} data-reveal="">
      {/* EVENT TIMELINE (DARK CYBER GLASS + CONNECTORS) */}
      <section className="astra-timeline">
        <div className="container">
          <div className="astra-timeline-layout">
            <div>
              <span className="astra-glass-pill">EVENT TIMELINE</span>
              <h2 className="astra-section-heading">
                TWO PHASES.
                <br />
                <span className="astra-blue-grad">ONE AUTONOMOUS MILESTONE.</span>
              </h2>
              <p style={{ margin: '14px 0 0', fontSize: '14.5px', color: 'var(--concrete)', maxWidth: '280px' }}>
                Follow the journey from initial idea to live autonomous agent build.
              </p>

              <svg
                className="astra-stepper-svg"
                viewBox="0 0 240 28"
                fill="none"
                aria-hidden="true"
              >
                <line x1="16" y1="14" x2="224" y2="14" stroke="rgba(120, 195, 255, 0.42)" strokeWidth="1.5" />
                <line x1="16" y1="14" x2="128" y2="14" stroke="#6CC8FF" strokeWidth="2" />
                <circle cx="16" cy="14" r="6" fill="rgba(88, 200, 255, 0.2)" stroke="#6CC8FF" strokeWidth="1.5" />
                <circle cx="16" cy="14" r="2.5" fill="#9AE7FF" />
                <circle cx="72" cy="14" r="6" fill="rgba(88, 200, 255, 0.2)" stroke="#6CC8FF" strokeWidth="1.5" />
                <circle cx="72" cy="14" r="2.5" fill="#9AE7FF" />
                <circle cx="128" cy="14" r="8" fill="rgba(88, 200, 255, 0.24)" stroke="#8AD8FF" strokeWidth="1.5" />
                <circle cx="128" cy="14" r="3.5" fill="#FFFFFF" />
                <circle cx="224" cy="14" r="6" fill="rgba(16, 36, 70, 0.8)" stroke="rgba(140, 195, 255, 0.45)" strokeWidth="1.5" />
                <circle cx="224" cy="14" r="2" fill="rgba(140, 195, 255, 0.65)" />
              </svg>
            </div>

            <div className="astra-timeline-stage">
              <svg
                className="astra-timeline-connectors"
                viewBox="0 0 1000 220"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {/* Connector 1 -> 2 */}
                <path
                  d="M236 135 C252 135, 245 85, 262 85"
                  stroke="#6CC8FF"
                  strokeWidth="2.2"
                  fill="none"
                />
                <circle cx="236" cy="135" r="4" fill="#8AD8FF" />
                <circle cx="262" cy="85" r="4" fill="#8AD8FF" />

                {/* Connector 2 -> 3 */}
                <path
                  d="M491 140 C507 140, 500 80, 517 80"
                  stroke="#6CC8FF"
                  strokeWidth="2.2"
                  fill="none"
                />
                <circle cx="491" cy="140" r="4" fill="#8AD8FF" />
                <circle cx="517" cy="80" r="4" fill="#8AD8FF" />

                {/* Connector 3 -> 4 (Coral accent) */}
                <path
                  d="M746 80 C762 80, 755 135, 772 135"
                  stroke="#E68A6C"
                  strokeWidth="2.2"
                  fill="none"
                />
                <circle cx="746" cy="80" r="4" fill="#F29E82" />
                <circle cx="772" cy="135" r="4" fill="#F29E82" />
              </svg>

              <div className="astra-timeline-grid">
                {timelineItems.map((item) => (
                  <article
                    key={item.tag}
                    className={`astra-timeline-card ${item.milestone ? 'is-milestone' : ''}`}
                  >
                    <div>
                      <div className="astra-phase-tag">{item.tag}</div>
                      <h3>{item.title}</h3>

                      {item.confirmed ? (
                        <div className="astra-date-confirmed">{item.date}</div>
                      ) : (
                        <div className="astra-date-chip">{item.date}</div>
                      )}
                    </div>

                    {item.action && (
                      <Link to={item.action.to} className="astra-card-action">
                        {item.action.label}
                      </Link>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROUND 1 SUBMISSION PROCESS */}
      <section className="submission-process-band" id="submission-process">
        <div className="container">
          <div className="submission-process-head">
            <div>
              <span className="eyebrow">ROUND 1 SUBMISSION PROCESS</span>
              <h2 className="section-title-display" style={{ marginBottom: 0, color: '#FFFFFF' }}>
                HOW ROUND 1 <span className="astra-blue-grad">WORKS.</span>
              </h2>
            </div>
            <Link to="/submit" className="astra-cta-pill">
              OPEN ROUND 1 PORTAL →
            </Link>
          </div>

          <div className="process-steps-grid">
            {ROUND1_STEPS.map((step) => (
              <div key={step.num} className="process-card">
                <div>
                  <div className="process-card-num">{step.num}</div>
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
