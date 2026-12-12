import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { DOMAINS } from '../../config/eventConfig';
import { useReveal } from '../../hooks/useReveal';
import { assetUrl } from '../../utils/assetPath';

export default function DomainsSection() {
  const [selectedDomain, setSelectedDomain] = useState(null);
  const revealRef = useReveal();

  return (
    <section className="section-black domains-section" id="domains" ref={revealRef} data-reveal="">
      <div className="container">
        <div className="domains-layout">
          <div>
            <span className="eyebrow">04 — DOMAINS</span>
            <h2 className="section-title-display" style={{ color: 'var(--paper)' }}>
              ONE TECHNOLOGY.
              <br />
              INFINITE DOMAINS.
            </h2>
            <p style={{ color: 'var(--concrete)', fontSize: '14px', margin: '0 0 18px', maxWidth: '300px' }}>
              Explore diverse domains where AI agents can create impact.
            </p>
            <button
              type="button"
              className="inline-action-link"
              onClick={() => setSelectedDomain(DOMAINS[0])}
            >
              Explore Domains →
            </button>
          </div>

          <div className="domains-grid">
            {DOMAINS.map((domain) => (
              <button
                key={domain.id}
                type="button"
                className="domain-card"
                onClick={() => setSelectedDomain(domain)}
              >
                <div className="domain-card-head">
                  <div className="domain-card-num">{domain.num}</div>
                  <div className="domain-card-title">{domain.name}</div>
                </div>
                <div className="domain-card-media">
                  <img src={assetUrl(domain.imageFile)} alt={`${domain.name} AI Agent track`} loading="lazy" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Domain Briefing Modal */}
      {selectedDomain && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="domain-modal-title"
          onClick={() => setSelectedDomain(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <div className="font-mono" style={{ fontSize: '11px', color: 'var(--orange)' }}>
                  TRACK {selectedDomain.num} / DOMAIN BRIEFING
                </div>
                <h3 id="domain-modal-title" className="font-display" style={{ margin: '4px 0 0', fontSize: '24px' }}>
                  {selectedDomain.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedDomain(null)}
                style={{
                  background: 'none',
                  border: '1px solid rgba(244,240,232,0.35)',
                  color: 'var(--paper)',
                  padding: '6px'
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '18px' }}>
                {DOMAINS.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setSelectedDomain(d)}
                    className={`btn btn-sm ${d.id === selectedDomain.id ? 'btn-orange' : 'btn-outline-dark'}`}
                  >
                    {d.num} {d.name}
                  </button>
                ))}
              </div>

              <p style={{ fontSize: '15px', lineHeight: 1.6, margin: '0 0 14px' }}>
                <strong>Agent Opportunity:</strong> {selectedDomain.focus}
              </p>
              <div
                style={{
                  padding: '14px',
                  border: '1px solid var(--black-jet)',
                  backgroundColor: 'var(--paper-alt)',
                  marginBottom: '16px'
                }}
              >
                <div className="font-mono" style={{ fontSize: '11px', fontWeight: 600, marginBottom: '6px' }}>
                  AUTONOMOUS AGENT LOOP EXAMPLE
                </div>
                <div style={{ fontSize: '13.5px' }}>{selectedDomain.exampleWorkflow}</div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <span className="placeholder-tag placeholder-tag-on-paper">
                  [Official Domain Problem Statements &amp; Track Assignments — Awaiting Confirmation]
                </span>
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link to="/register" className="btn btn-orange btn-sm" onClick={() => setSelectedDomain(null)}>
                  Register Under {selectedDomain.name} →
                </Link>
                <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => setSelectedDomain(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
