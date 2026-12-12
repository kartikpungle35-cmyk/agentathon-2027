import { useState } from 'react';
import { useEvent } from '../../context/EventContext';
import { publicApi } from '../../services/api';
import { useReveal } from '../../hooks/useReveal';

export default function TeamAndContactSection() {
  const { settings } = useEvent();
  const revealRef = useReveal();

  const [form, setForm] = useState({
    name: '',
    email: '',
    organization: '',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback({ type: '', text: '' });
    try {
      const res = await publicApi.sendContact(form);
      setFeedback({ type: 'success', text: res.message || 'Message received.' });
      setForm({ name: '', email: '', organization: '', subject: '', message: '' });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Unable to submit message.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section-black" id="contact" ref={revealRef} data-reveal="">
      <div className="container">
        <div className="split-band">
          {/* 13 — ORGANIZING TEAM & SPONSORS */}
          <div className="split-half split-half-left" id="team">
            <span className="eyebrow">13 — ORGANIZING TEAM</span>
            <h2 className="section-title-display" style={{ color: 'var(--paper)' }}>
              ORGANIZING COMMITTEE.
            </h2>

            <div className="team-grid">
              {(settings.organizers || []).map((member, index) => (
                <div key={`${member.role}-${index}`} className="team-slot-card">
                  <div className="team-slot-role">{member.role}</div>
                  <div className="team-slot-name">{member.name}</div>
                  {member.affiliation && (
                    <div className="font-mono" style={{ fontSize: '11px', color: 'var(--muted-light)' }}>
                      {member.affiliation}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: '16px',
                padding: '14px 16px',
                border: '1px solid var(--line-dark)',
                backgroundColor: 'var(--black-surface)'
              }}
            >
              <div className="font-mono" style={{ fontSize: '11px', color: 'var(--orange)', marginBottom: '6px' }}>
                SPONSORS &amp; PARTNERS
              </div>
              <span className="placeholder-tag">{settings.sponsorsNote}</span>
            </div>
          </div>

          {/* 14 — CONTACT */}
          <div className="split-half split-half-right">
            <span className="eyebrow">14 — CONTACT</span>
            <h2 className="section-title-display" style={{ color: 'var(--paper)' }}>
              REACH THE ORGANIZERS.
            </h2>

            <form className="contact-form" onSubmit={handleSubmit}>
              {feedback.text && (
                <div className={`alert-box ${feedback.type === 'success' ? 'alert-success' : 'alert-error'}`}>
                  {feedback.text}
                </div>
              )}

              <div className="contact-row">
                <input
                  type="text"
                  name="name"
                  className="brutal-input"
                  placeholder="Your Full Name *"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  className="brutal-input"
                  placeholder="Email Address *"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-row">
                <input
                  type="text"
                  name="organization"
                  className="brutal-input"
                  placeholder="Institution / Organization"
                  value={form.organization}
                  onChange={handleChange}
                />
                <input
                  type="text"
                  name="subject"
                  className="brutal-input"
                  placeholder="Subject *"
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <textarea
                name="message"
                className="brutal-textarea"
                placeholder="Questions regarding eligibility, tracks, partnerships, or submissions *"
                value={form.message}
                onChange={handleChange}
                required
              />

              <div>
                <button type="submit" className="btn btn-orange" disabled={submitting}>
                  {submitting ? 'SENDING...' : 'SEND MESSAGE →'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
