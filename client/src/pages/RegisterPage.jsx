import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useEvent } from '../context/EventContext';

const DOMAIN_OPTIONS = [
  'Healthcare',
  'Education',
  'Agriculture',
  'Finance',
  'Smart Cities',
  'Environment',
  'Open Innovation'
];

export default function RegisterPage() {
  const { register } = useAuth();
  const { settings } = useEvent();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    teamName: '',
    institution: '',
    domainInterest: 'Healthcare',
    leaderName: '',
    leaderEmail: '',
    leaderPhone: '',
    password: '',
    confirmPassword: ''
  });
  const [members, setMembers] = useState([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleField = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const addMember = () => {
    setMembers((prev) => [...prev, { fullName: '', email: '', role: 'Builder' }]);
  };

  const updateMember = (idx, key, val) => {
    setMembers((prev) => prev.map((m, i) => (i === idx ? { ...m, [key]: val } : m)));
  };

  const removeMember = (idx) => {
    setMembers((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      await register({
        teamName: form.teamName,
        institution: form.institution,
        domainInterest: form.domainInterest,
        leaderName: form.leaderName,
        leaderEmail: form.leaderEmail,
        leaderPhone: form.leaderPhone,
        password: form.password,
        members
      });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="portal-page portal-page-paper">
      <div className="container">
        <div className="auth-shell">
          <div className="portal-header">
            <div>
              <span className="eyebrow">PHASE 00 / TEAM REGISTRATION</span>
              <h1 className="section-title-display" style={{ marginBottom: 0 }}>
                REGISTER YOUR TEAM.
              </h1>
            </div>
            <Link to="/login" className="btn btn-outline-dark btn-sm">
              Already Registered? Login →
            </Link>
          </div>

          <div className="alert-box alert-info" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', justifyContent: 'space-between' }}>
            <div>
              <strong>Schedule:</strong> Round 1 Online Evaluation around 15 January 2027 • Tentative Finale 26–28 January 2027.
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <span className="placeholder-tag placeholder-tag-on-paper">{settings.teamSizePolicy}</span>
              <span className="placeholder-tag placeholder-tag-on-paper">{settings.registrationFee}</span>
            </div>
          </div>

          {!settings.registrationOpen ? (
            <div className="portal-card-paper">
              <h2 className="font-heading" style={{ marginTop: 0 }}>Registration Currently Closed</h2>
              <p>Team intake is paused by the organizing committee. Check back or review the Shortlist portal.</p>
              <Link to="/" className="btn btn-black btn-sm">Return Home →</Link>
            </div>
          ) : (
            <form className="portal-card-paper" onSubmit={handleSubmit}>
              {error && <div className="alert-box alert-error">{error}</div>}

              <div className="form-grid-2">
                <div className="field-group">
                  <label className="field-label" htmlFor="teamName">Team Name *</label>
                  <input
                    id="teamName"
                    name="teamName"
                    className="paper-input"
                    value={form.teamName}
                    onChange={handleField}
                    placeholder="e.g. Autonomous Ops"
                    required
                  />
                </div>
                <div className="field-group">
                  <label className="field-label" htmlFor="institution">Institution / College *</label>
                  <input
                    id="institution"
                    name="institution"
                    className="paper-input"
                    value={form.institution}
                    onChange={handleField}
                    placeholder="University or Institute"
                    required
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="field-group">
                  <label className="field-label" htmlFor="domainInterest">Target Problem Domain *</label>
                  <select
                    id="domainInterest"
                    name="domainInterest"
                    className="paper-select"
                    value={form.domainInterest}
                    onChange={handleField}
                  >
                    {DOMAIN_OPTIONS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div className="field-group">
                  <label className="field-label" htmlFor="leaderPhone">Team Lead Phone *</label>
                  <input
                    id="leaderPhone"
                    name="leaderPhone"
                    className="paper-input"
                    value={form.leaderPhone}
                    onChange={handleField}
                    placeholder="+91 98XXXXXXXX"
                    required
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="field-group">
                  <label className="field-label" htmlFor="leaderName">Team Lead Full Name *</label>
                  <input
                    id="leaderName"
                    name="leaderName"
                    className="paper-input"
                    value={form.leaderName}
                    onChange={handleField}
                    required
                  />
                </div>
                <div className="field-group">
                  <label className="field-label" htmlFor="leaderEmail">Team Lead Email *</label>
                  <input
                    id="leaderEmail"
                    type="email"
                    name="leaderEmail"
                    className="paper-input"
                    value={form.leaderEmail}
                    onChange={handleField}
                    required
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="field-group">
                  <label className="field-label" htmlFor="password">Portal Password (Min 8 chars) *</label>
                  <input
                    id="password"
                    type="password"
                    name="password"
                    className="paper-input"
                    value={form.password}
                    onChange={handleField}
                    required
                  />
                </div>
                <div className="field-group">
                  <label className="field-label" htmlFor="confirmPassword">Confirm Password *</label>
                  <input
                    id="confirmPassword"
                    type="password"
                    name="confirmPassword"
                    className="paper-input"
                    value={form.confirmPassword}
                    onChange={handleField}
                    required
                  />
                </div>
              </div>

              {/* Additional Team Members */}
              <div style={{ marginTop: '12px', paddingTop: '18px', borderTop: '1px solid var(--line-light)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '10px' }}>
                  <div>
                    <div className="field-label" style={{ marginBottom: '2px' }}>Additional Team Members (Optional)</div>
                    <small style={{ color: 'var(--muted-dark)' }}>You can also add or update members later from your Participant Dashboard.</small>
                  </div>
                  <button type="button" className="btn btn-outline-dark btn-sm" onClick={addMember}>
                    <Plus size={14} /> Add Member
                  </button>
                </div>

                {members.map((m, idx) => (
                  <div key={idx} className="member-row">
                    <input
                      type="text"
                      className="paper-input"
                      placeholder="Member Full Name"
                      value={m.fullName}
                      onChange={(e) => updateMember(idx, 'fullName', e.target.value)}
                      required
                    />
                    <input
                      type="email"
                      className="paper-input"
                      placeholder="Member Email"
                      value={m.email}
                      onChange={(e) => updateMember(idx, 'email', e.target.value)}
                      required
                    />
                    <input
                      type="text"
                      className="paper-input"
                      placeholder="Role (e.g. Agent Architect)"
                      value={m.role}
                      onChange={(e) => updateMember(idx, 'role', e.target.value)}
                    />
                    <button
                      type="button"
                      className="btn btn-outline-dark btn-sm"
                      aria-label="Remove member"
                      onClick={() => removeMember(idx)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '22px', display: 'flex', justifyContent: 'flex-end' }}>
                <button type="submit" className="btn btn-orange" disabled={submitting}>
                  {submitting ? 'CREATING TEAM...' : 'COMPLETE TEAM REGISTRATION →'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
