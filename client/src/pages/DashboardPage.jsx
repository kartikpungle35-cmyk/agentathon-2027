import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useEvent } from '../context/EventContext';
import { teamApi } from '../services/api';

const DOMAIN_OPTIONS = [
  'Healthcare',
  'Education',
  'Agriculture',
  'Finance',
  'Smart Cities',
  'Environment',
  'Open Innovation'
];

export default function DashboardPage() {
  const { user, team, submission, setTeam, refreshProfile } = useAuth();
  const { announcements, settings } = useEvent();

  const [institution, setInstitution] = useState(team?.institution || '');
  const [domainInterest, setDomainInterest] = useState(team?.domainInterest || 'Healthcare');
  const [leaderPhone, setLeaderPhone] = useState(team?.leader?.phone || '');
  const [members, setMembers] = useState(team?.members || []);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  useEffect(() => {
    if (team) {
      setInstitution(team.institution || '');
      setDomainInterest(team.domainInterest || 'Healthcare');
      setLeaderPhone(team.leader?.phone || '');
      setMembers(team.members || []);
    }
  }, [team]);

  const addMember = () => setMembers((prev) => [...prev, { fullName: '', email: '', role: 'Builder' }]);
  const removeMember = (idx) => setMembers((prev) => prev.filter((_, i) => i !== idx));
  const updateMember = (idx, key, val) =>
    setMembers((prev) => prev.map((m, i) => (i === idx ? { ...m, [key]: val } : m)));

  const handleSaveRoster = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback({ type: '', text: '' });
    try {
      const data = await teamApi.updateMine({
        institution,
        domainInterest,
        leaderPhone,
        members
      });
      setTeam(data.team);
      setFeedback({ type: 'success', text: 'Team roster updated.' });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Update failed.' });
    } finally {
      setSaving(false);
    }
  };

  if (!team) {
    return (
      <main className="portal-page portal-page-black">
        <div className="container">
          <div className="portal-card">
            <h1 className="section-title-display" style={{ color: 'var(--paper)' }}>PARTICIPANT PORTAL</h1>
            <p style={{ color: 'var(--concrete)' }}>Signed in as {user?.email}. No team profile linked.</p>
            <Link to="/admin" className="btn btn-orange btn-sm">Open Admin Console →</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="portal-page portal-page-black">
      <div className="container">
        <div className="portal-header">
          <div>
            <span className="eyebrow">PARTICIPANT DASHBOARD • {team.teamCode}</span>
            <h1 className="section-title-display" style={{ color: 'var(--paper)', marginBottom: 0 }}>
              {team.teamName}
            </h1>
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
            <span className={`status-pill status-${team.status}`}>{team.status.toUpperCase()}</span>
            <Link to="/submit" className="btn btn-orange btn-sm">
              {submission?.status === 'submitted' || submission?.status === 'evaluated'
                ? 'View Round 1 Submission →'
                : 'Submit Round 1 Proposal →'}
            </Link>
          </div>
        </div>

        {/* Phase Progress Strip */}
        <div className="kpi-grid">
          <div className="kpi-tile">
            <div className="kpi-label">TEAM CODE</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '20px', color: 'var(--orange)', marginTop: '6px' }}>
              {team.teamCode}
            </div>
          </div>
          <div className="kpi-tile">
            <div className="kpi-label">ROUND 1 ONLINE</div>
            <div style={{ fontSize: '15px', fontWeight: 600, marginTop: '6px' }}>Around 15 January 2027</div>
            <div style={{ fontSize: '12px', color: 'var(--muted-light)', marginTop: '4px' }}>
              Status: {(submission?.status || 'NOT STARTED').toUpperCase()}
            </div>
          </div>
          <div className="kpi-tile">
            <div className="kpi-label">FINAL OFFLINE HACKATHON</div>
            <div style={{ fontSize: '15px', fontWeight: 600, marginTop: '6px' }}>26–28 January 2027 (Tentative)</div>
            <div style={{ fontSize: '12px', color: 'var(--muted-light)', marginTop: '4px' }}>
              Venue: {settings.venue}
            </div>
          </div>
          <div className="kpi-tile">
            <div className="kpi-label">TEAM ROSTER</div>
            <div style={{ fontSize: '20px', fontFamily: 'var(--font-display)', marginTop: '6px' }}>
              {1 + (team.members?.length || 0)} BUILDER(S)
            </div>
            <div style={{ fontSize: '11px', color: 'var(--orange)', marginTop: '4px' }}>{settings.teamSizePolicy}</div>
          </div>
        </div>

        <div className="dashboard-grid">
          {/* Team Roster Management */}
          <form className="portal-card" onSubmit={handleSaveRoster}>
            <span className="eyebrow">TEAM PROFILE &amp; ROSTER</span>
            {feedback.text && (
              <div className={`alert-box ${feedback.type === 'success' ? 'alert-success' : 'alert-error'}`}>
                {feedback.text}
              </div>
            )}

            <div className="form-grid-2">
              <div className="field-group">
                <label className="field-label">Institution</label>
                <input
                  className="brutal-input"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  required
                />
              </div>
              <div className="field-group">
                <label className="field-label">Target Domain</label>
                <select
                  className="brutal-select"
                  value={domainInterest}
                  onChange={(e) => setDomainInterest(e.target.value)}
                >
                  {DOMAIN_OPTIONS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-grid-2">
              <div className="field-group">
                <label className="field-label">Team Lead</label>
                <input className="brutal-input" value={`${team.leader?.fullName} (${team.leader?.email})`} disabled />
              </div>
              <div className="field-group">
                <label className="field-label">Lead Phone</label>
                <input
                  className="brutal-input"
                  value={leaderPhone}
                  onChange={(e) => setLeaderPhone(e.target.value)}
                  required
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '10px 0 12px' }}>
              <span className="field-label">Additional Members</span>
              <button type="button" className="btn btn-outline-light btn-sm" onClick={addMember}>
                <Plus size={14} /> Add Member
              </button>
            </div>

            {members.length === 0 ? (
              <p style={{ fontSize: '13px', color: 'var(--muted-light)', marginBottom: '16px' }}>
                No additional members listed yet.
              </p>
            ) : (
              members.map((m, idx) => (
                <div key={idx} className="member-row">
                  <input
                    className="brutal-input"
                    placeholder="Full Name"
                    value={m.fullName}
                    onChange={(e) => updateMember(idx, 'fullName', e.target.value)}
                    required
                  />
                  <input
                    type="email"
                    className="brutal-input"
                    placeholder="Email"
                    value={m.email}
                    onChange={(e) => updateMember(idx, 'email', e.target.value)}
                    required
                  />
                  <input
                    className="brutal-input"
                    placeholder="Role"
                    value={m.role}
                    onChange={(e) => updateMember(idx, 'role', e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-light btn-sm"
                    onClick={() => removeMember(idx)}
                    aria-label="Remove member"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))
            )}

            <button type="submit" className="btn btn-orange btn-sm" disabled={saving}>
              {saving ? 'SAVING...' : 'SAVE TEAM DETAILS'}
            </button>
          </form>

          {/* Submission Status & Announcements */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="portal-card">
              <span className="eyebrow">ROUND 1 SUBMISSION STATUS</span>
              {submission ? (
                <div>
                  <h3 className="font-heading" style={{ margin: '0 0 8px' }}>
                    {submission.agentName || 'Untitled Draft Proposal'}
                  </h3>
                  <p style={{ fontSize: '13.5px', color: 'var(--concrete)', margin: '0 0 14px' }}>
                    Domain: <strong>{submission.domain || team.domainInterest}</strong> • Status:{' '}
                    <span className={`status-pill status-${submission.status === 'draft' ? 'registered' : 'submitted'}`}>
                      {submission.status.toUpperCase()}
                    </span>
                  </p>
                  {submission.evaluation?.feedback && (
                    <div className="alert-box alert-info" style={{ marginBottom: '14px' }}>
                      <strong>Reviewer Feedback:</strong> {submission.evaluation.feedback}
                    </div>
                  )}
                  <Link to="/submit" className="btn btn-outline-light btn-sm">
                    {submission.status === 'evaluated' ? 'Inspect Review →' : 'Edit / Submit Proposal →'}
                  </Link>
                </div>
              ) : (
                <div>
                  <p style={{ fontSize: '13.5px', color: 'var(--concrete)', margin: '0 0 14px' }}>
                    You have not started your Round 1 AI Agent architecture proposal yet.
                  </p>
                  <Link to="/submit" className="btn btn-orange btn-sm">
                    Start Round 1 Proposal →
                  </Link>
                </div>
              )}
            </div>

            <div className="portal-card">
              <span className="eyebrow">OFFICIAL ANNOUNCEMENTS</span>
              {announcements.length === 0 ? (
                <p style={{ fontSize: '13px', color: 'var(--muted-light)' }}>No announcements yet.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {announcements.map((a) => (
                    <div
                      key={a._id}
                      style={{
                        padding: '12px 14px',
                        border: '1px solid var(--line-dark)',
                        backgroundColor: 'var(--black-elevated)'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', marginBottom: '4px' }}>
                        <strong style={{ fontSize: '14px' }}>{a.title}</strong>
                        <span className="badge-mono badge-online">{a.category}</span>
                      </div>
                      <p style={{ fontSize: '13px', color: 'var(--concrete)', margin: 0 }}>{a.body}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
