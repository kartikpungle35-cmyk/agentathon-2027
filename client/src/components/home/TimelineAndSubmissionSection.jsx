import { Link } from 'react-router-dom';
import { useEvent } from '../../context/EventContext';
import { ROUND1_STEPS } from '../../config/eventConfig';
import { useReveal } from '../../hooks/useReveal';

export default function TimelineAndSubmissionSection() {
  const { settings } = useEvent();
  const revealRef = useReveal();

  const timelineItems = [
    {
      tag: 'PHASE 00 / INTAKE',
      title: 'Team Registration',
      date: settings.registrationDeadline,
      confirmed: false,
      note: 'Create your team profile and select your target problem domain.'
    },
    {
      tag: 'PHASE 01 / ONLINE',
      title: 'Round 1 Evaluation',
      date: 'Around 15 January 2027',
      confirmed: true,
      note: 'Online screening of agent architecture, reasoning loop, and prototype evidence.'
    },
    {
      tag: 'MILESTONE / SELECTION',
      title: 'Shortlist Announcement',
      date: settings.shortlistDate,
      confirmed: false,
      note: 'Selected teams advance to the one-day offline build finale.',
      action: { label: 'View Shortlist Portal →', to: '/shortlist' }
    },
    {
      tag: 'PHASE 02 / OFFLINE',
      title: 'One-Day Final Hackathon',
      date: '26–28 January 2027 (Tentative)',
      confirmed: true,
      note: 'Live agent testing, build sprint, and final jury demonstration.',
      action: { label: 'Results Portal →', to: '/results' }
    }
  ];

  return (
    <section className="section-paper timeline-section" id="timeline" ref={revealRef} data-reveal="">
      <div className="container">
        <div>
          <span className="eyebrow">07 — EVENT TIMELINE</span>
          <h2 className="section-title-display">
            TWO PHASES. ONE AUTONOMOUS MILESTONE.
          </h2>
        </div>

        <div className="timeline-rail">
          {timelineItems.map((item) => (
            <div key={item.tag} className={`timeline-step ${item.confirmed ? 'confirmed' : 'pending'}`}>
              <div className="timeline-phase-tag">{item.tag}</div>
              <h3>{item.title}</h3>
              <div className="timeline-date">
                {item.confirmed ? (
                  item.date
                ) : (
                  <span className="placeholder-tag placeholder-tag-on-paper">{item.date}</span>
                )}
              </div>
              <p style={{ fontSize: '13px', color: '#2c2b28', margin: '0 0 12px' }}>{item.note}</p>
              {item.action && (
                <Link to={item.action.to} className="inline-action-link" style={{ color: 'var(--black-jet)' }}>
                  {item.action.label}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* 08 — ROUND 1 SUBMISSION PROCESS */}
        <div className="submission-process-band" id="submission-process">
          <div className="submission-process-head">
            <div>
              <span className="eyebrow">08 — ROUND 1 SUBMISSION PROCESS</span>
              <h2 className="section-title-display" style={{ marginBottom: 0 }}>
                HOW ROUND 1 WORKS.
              </h2>
            </div>
            <Link to="/submit" className="btn btn-black">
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
      </div>
    </section>
  );
}
