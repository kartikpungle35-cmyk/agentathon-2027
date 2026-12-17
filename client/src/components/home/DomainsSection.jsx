import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Globe2,
  GraduationCap,
  Sprout,
  Stethoscope,
  TrendingUp,
  X
} from 'lucide-react';
import { DOMAINS } from '../../config/eventConfig';
import { useReveal } from '../../hooks/useReveal';
import { assetUrl } from '../../utils/assetPath';

const DOMAIN_ICONS = {
  healthcare: Stethoscope,
  education: GraduationCap,
  agriculture: Sprout,
  finance: TrendingUp,
  'smart-cities': Building2,
  environment: Globe2
};

export default function DomainsSection() {
  const [selectedDomain, setSelectedDomain] = useState(null);
  const revealRef = useReveal();

  return (
    <section className="astra-domains" id="domains" ref={revealRef} data-reveal="">
      <div className="container">
        <div className="astra-domains-layout">
          <div>
            <span className="astra-glass-pill">DOMAINS</span>
            <h2 className="astra-section-heading">
              ONE TECHNOLOGY.
              <br />
              <span className="astra-blue-grad">INFINITE DOMAINS.</span>
            </h2>
            <p style={{ color: 'var(--concrete)', fontSize: '14.5px', margin: '14px 0 24px', maxWidth: '300px' }}>
              Explore diverse domains where AI agents can create impact.
            </p>
            <button
              type="button"
              className="astra-cta-pill"
              onClick={() => setSelectedDomain(DOMAINS[0])}
            >
              <span>Explore Domains</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="astra-domains-grid">
            {DOMAINS.map((domain) => {
              const IconComp = DOMAIN_ICONS[domain.id] || Globe2;
              return (
                <button
                  key={domain.id}
                  type="button"
                  className="astra-domain-card"
                  onClick={() => setSelectedDomain(domain)}
                >
                  <div>
                    <div className="astra-domain-num">{domain.num}</div>
                    <div className="astra-domain-name">{domain.name}</div>
                  </div>

                  <div className="astra-domain-icon" aria-hidden="true">
                    <IconComp size={42} strokeWidth={1.55} />
                  </div>

                  <div className="astra-domain-photo">
                    <img
                      src={assetUrl(domain.imageFile)}
                      alt={`${domain.name} AI Agent track`}
                      loading="lazy"
                    />
                  </div>
                </button>
              );
            })}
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
                <div className="font-mono" style={{ fontSize: '11px', color: 'var(--cyan)' }}>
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
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(130,195,255,0.4)',
                  borderRadius: '999px',
                  color: '#FFFFFF',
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

              <p style={{ fontSize: '15px', lineHeight: 1.6, margin: '0 0 14px', color: '#0D1B33' }}>
                <strong>Agent Opportunity:</strong> {selectedDomain.focus}
              </p>
              <div
                style={{
                  padding: '14px',
                  borderRadius: '12px',
                  border: '1px solid rgba(24, 72, 140, 0.2)',
                  backgroundColor: 'rgba(255, 255, 255, 0.85)',
                  marginBottom: '16px'
                }}
              >
                <div className="font-mono" style={{ fontSize: '11px', fontWeight: 600, marginBottom: '6px', color: '#1668E3' }}>
                  AUTONOMOUS AGENT LOOP EXAMPLE
                </div>
                <div style={{ fontSize: '13.5px', color: '#1D3354' }}>{selectedDomain.exampleWorkflow}</div>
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
