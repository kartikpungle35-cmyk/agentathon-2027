import { useCallback, useEffect, useState } from 'react';
import { adminApi } from '../services/api';
import { useEvent } from '../context/EventContext';

const TABS = [
  { id: 'overview', label: 'Overview & Toggles' },
  { id: 'teams', label: 'Teams' },
  { id: 'submissions', label: 'Round 1 Evaluation' },
  { id: 'announcements', label: 'Announcements' },
  { id: 'contacts', label: 'Contact Inbox' },
  { id: 'settings', label: 'Event Config' }
];

const STATUS_OPTIONS = ['registered', 'submitted', 'shortlisted', 'finalist', 'winner', 'rejected'];

export default function AdminDashboardPage() {
  const { refreshEvent } = useEvent();

  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [settings, setSettings] = useState(null);
  const [teams, setTeams] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState({ type: '', text: '' });

  // Filters
  const [teamSearch, setTeamSearch] = useState('');
  const [teamStatusFilter, setTeamStatusFilter] = useState('');

  // Selected submission for scoring
  const [evalTarget, setEvalTarget] = useState(null);
  const [evalForm, setEvalForm] = useState({
    reasoningScore: '',
    decisionScore: '',
    autonomyScore: '',
    innovationScore: '',
    creativityScore: '',
    usefulnessScore: '',
    feedback: ''
  });

  // New announcement
  const [newAnn, setNewAnn] = useState({ title: '', body: '', category: 'general', pinned: false });

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [statsRes, teamsRes, subsRes, annRes, contactsRes] = await Promise.all([
        adminApi.getStats(),
        adminApi.getTeams({ search: teamSearch, status: teamStatusFilter }),
        adminApi.getSubmissions(),
        adminApi.getAnnouncements(),
        adminApi.getContacts()
      ]);
      setStats(statsRes.stats);
      setSettings(statsRes.settings);
      setTeams(teamsRes.teams || []);
      setSubmissions(subsRes.submissions || []);
      setAnnouncements(annRes.announcements || []);
      setContacts(contactsRes.contacts || []);
    } catch (err) {
      setNotice({ type: 'error', text: err.message || 'Failed loading admin data.' });
    } finally {
      setLoading(false);
    }
  }, [teamSearch, teamStatusFilter]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleToggleSetting = async (field) => {
    if (!settings) return;
    const nextVal = !settings[field];
    try {
      const res = await adminApi.updateSettings({ [field]: nextVal });
      setSettings(res.settings);
      await refreshEvent();
      setNotice({ type: 'success', text: `Updated ${field} to ${nextVal ? 'ON' : 'OFF'}.` });
    } catch (err) {
      setNotice({ type: 'error', text: err.message });
    }
  };

  const handleSaveSettingsForm = async (e) => {
    e.preventDefault();
    try {
      const res = await adminApi.updateSettings(settings);
      setSettings(res.settings);
      await refreshEvent();
      setNotice({ type: 'success', text: 'Event configuration & placeholders saved live.' });
    } catch (err) {
      setNotice({ type: 'error', text: err.message });
    }
  };

  const handleTeamUpdate = async (teamId, status, awardTitle = '') => {
    try {
      await adminApi.updateTeamStatus(teamId, { status, awardTitle });
      await loadAll();
      setNotice({ type: 'success', text: 'Team status updated.' });
    } catch (err) {
      setNotice({ type: 'error', text: err.message });
    }
  };

  const openEvaluation = (sub) => {
    setEvalTarget(sub);
    setEvalForm({
      reasoningScore: sub.evaluation?.reasoningScore ?? '',
      decisionScore: sub.evaluation?.decisionScore ?? '',
      autonomyScore: sub.evaluation?.autonomyScore ?? '',
      innovationScore: sub.evaluation?.innovationScore ?? '',
      creativityScore: sub.evaluation?.creativityScore ?? '',
      usefulnessScore: sub.evaluation?.usefulnessScore ?? '',
      feedback: sub.evaluation?.feedback ?? ''
    });
  };

  const saveEvaluation = async (e) => {
    e.preventDefault();
    if (!evalTarget) return;
    try {
      await adminApi.evaluateSubmission(evalTarget._id, evalForm);
      setEvalTarget(null);
      await loadAll();
      setNotice({ type: 'success', text: 'Evaluation saved.' });
    } catch (err) {
      setNotice({ type: 'error', text: err.message });
    }
  };

  const exportTeamsCsv = () => {
    const headers = ['Team Code', 'Team Name', 'Institution', 'Domain', 'Leader Name', 'Leader Email', 'Members Count', 'Status', 'Award'];
    const rows = teams.map((t) => [
      t.teamCode,
      `"${(t.teamName || '').replace(/"/g, '""')}"`,
      `"${(t.institution || '').replace(/"/g, '""')}"`,
      t.domainInterest,
      `"${(t.leader?.fullName || '').replace(/"/g, '""')}"`,
      t.leader?.email || '',
      1 + (t.members?.length || 0),
      t.status,
      `"${(t.awardTitle || '').replace(/"/g, '""')}"`
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'agentathon-teams.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const createAnnouncement = async (e) => {
    e.preventDefault();
    try {
      await adminApi.createAnnouncement(newAnn);
      setNewAnn({ title: '', body: '', category: 'general', pinned: false });
      await loadAll();
      await refreshEvent();
      setNotice({ type: 'success', text: 'Announcement published.' });
    } catch (err) {
      setNotice({ type: 'error', text: err.message });
    }
  };

  const deleteAnnouncement = async (id) => {
    try {
      await adminApi.deleteAnnouncement(id);
      await loadAll();
      await refreshEvent();
      setNotice({ type: 'success', text: 'Announcement deleted.' });
    } catch (err) {
      setNotice({ type: 'error', text: err.message });
    }
  };

  const updateContact = async (id, status) => {
    try {
      await adminApi.updateContactStatus(id, status);
      await loadAll();
    } catch (err) {
      setNotice({ type: 'error', text: err.message });
    }
  };

  return (
    <main className="portal-page portal-page-black">
      <div className="container">
        <div className="portal-header">
          <div>
            <span className="eyebrow">ORGANIZING COMMITTEE CONSOLE</span>
            <h1 className="section-title-display" style={{ color: 'var(--paper)', marginBottom: 0 }}>
              ADMIN DASHBOARD.
            </h1>
          </div>
          <button type="button" className="btn btn-outline-light btn-sm" onClick={loadAll}>
            Refresh Data
          </button>
        </div>

        {notice.text && (
          <div className={`alert-box ${notice.type === 'success' ? 'alert-success' : 'alert-error'}`}>
            {notice.text}
          </div>
        )}

        <div className="brutal-tabs" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              className={`brutal-tab ${tab === t.id ? 'active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {loading && !stats ? (
          <p className="font-mono" style={{ color: 'var(--orange)' }}>LOADING CONSOLE...</p>
        ) : (
          <>
            {/* TAB 1: OVERVIEW */}
            {tab === 'overview' && stats && settings && (
              <div>
                <div className="kpi-grid">
                  <div className="kpi-tile">
                    <div className="kpi-num">{stats.totalTeams}</div>
                    <div className="kpi-label">Registered Teams</div>
                  </div>
                  <div className="kpi-tile">
                    <div className="kpi-num">{stats.totalParticipants}</div>
                    <div className="kpi-label">Total Builders</div>
                  </div>
                  <div className="kpi-tile">
                    <div className="kpi-num">{stats.submittedProposals}</div>
                    <div className="kpi-label">Submitted Proposals</div>
                  </div>
                  <div className="kpi-tile">
                    <div className="kpi-num">{stats.shortlistedCount}</div>
                    <div className="kpi-label">Shortlisted</div>
                  </div>
                  <div className="kpi-tile">
                    <div className="kpi-num">{stats.unreadContacts}</div>
                    <div className="kpi-label">Unread Inquiries</div>
                  </div>
                </div>

                <span className="eyebrow">LIVE PORTAL GATES</span>
                <div className="toggle-grid">
                  {[
                    { key: 'registrationOpen', label: 'Team Registration Open' },
                    { key: 'submissionOpen', label: 'Round 1 Submissions Open' },
                    { key: 'shortlistPublished', label: 'Publish Round 1 Shortlist' },
                    { key: 'resultsPublished', label: 'Publish Final Results' }
                  ].map((item) => (
                    <div key={item.key} className="toggle-card">
                      <div>
                        <strong style={{ fontSize: '14px', display: 'block' }}>{item.label}</strong>
                        <span className="font-mono" style={{ fontSize: '11px', color: settings[item.key] ? 'var(--success)' : 'var(--muted-light)' }}>
                          {settings[item.key] ? 'LIVE / ENABLED' : 'HIDDEN / CLOSED'}
                        </span>
                      </div>
                      <button
                        type="button"
                        className={`btn btn-sm ${settings[item.key] ? 'btn-orange' : 'btn-outline-light'}`}
                        onClick={() => handleToggleSetting(item.key)}
                      >
                        {settings[item.key] ? 'Disable' : 'Enable'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: TEAMS */}
            {tab === 'teams' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', flex: 1 }}>
                    <input
                      className="brutal-input"
                      style={{ maxWidth: '300px' }}
                      placeholder="Search code, team, institution..."
                      value={teamSearch}
                      onChange={(e) => setTeamSearch(e.target.value)}
                    />
                    <select
                      className="brutal-select"
                      style={{ maxWidth: '200px' }}
                      value={teamStatusFilter}
                      onChange={(e) => setTeamStatusFilter(e.target.value)}
                    >
                      <option value="">All Statuses</option>
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>{s.toUpperCase()}</option>
                      ))}
                    </select>
                  </div>
                  <button type="button" className="btn btn-outline-light btn-sm" onClick={exportTeamsCsv}>
                    Export CSV ↓
                  </button>
                </div>

                {teams.length === 0 ? (
                  <div className="portal-card">No teams registered yet.</div>
                ) : (
                  <div className="data-table-wrap">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Code</th>
                          <th>Team &amp; Lead</th>
                          <th>Domain</th>
                          <th>Round 1</th>
                          <th>Status</th>
                          <th>Award Title (Optional)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {teams.map((t) => (
                          <tr key={t._id}>
                            <td className="font-mono" style={{ color: 'var(--orange)' }}>{t.teamCode}</td>
                            <td>
                              <strong>{t.teamName}</strong>
                              <div style={{ fontSize: '12px', color: 'var(--muted-light)' }}>
                                {t.institution} • {t.leader?.fullName} ({t.leader?.email})
                              </div>
                            </td>
                            <td>{t.domainInterest}</td>
                            <td>{t.submission?.status ? t.submission.status.toUpperCase() : 'NONE'}</td>
                            <td>
                              <select
                                className="brutal-select"
                                value={t.status}
                                onChange={(e) => handleTeamUpdate(t._id, e.target.value, t.awardTitle)}
                              >
                                {STATUS_OPTIONS.map((s) => (
                                  <option key={s} value={s}>{s.toUpperCase()}</option>
                                ))}
                              </select>
                            </td>
                            <td>
                              <input
                                className="brutal-input"
                                defaultValue={t.awardTitle || ''}
                                placeholder="e.g. Overall Winner"
                                onBlur={(e) => {
                                  if (e.target.value !== (t.awardTitle || '')) {
                                    handleTeamUpdate(t._id, t.status, e.target.value);
                                  }
                                }}
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: SUBMISSIONS & EVALUATION */}
            {tab === 'submissions' && (
              <div>
                <div className="alert-box alert-info">
                  Evaluation Criteria: AI Agent Performance (Reasoning, Decision-making, Autonomy) + Human Evaluation (Innovation, Creativity, Practical Usefulness). {settings?.judgingWeightageNote}
                </div>

                {submissions.length === 0 ? (
                  <div className="portal-card">No Round 1 submissions yet.</div>
                ) : (
                  <div className="data-table-wrap">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Team</th>
                          <th>Agent Name</th>
                          <th>Domain</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {submissions.map((sub) => (
                          <tr key={sub._id}>
                            <td>
                              <span className="font-mono" style={{ color: 'var(--orange)' }}>
                                {sub.team?.teamCode || '—'}
                              </span>
                              <div><strong>{sub.team?.teamName || 'Unknown Team'}</strong></div>
                            </td>
                            <td>{sub.agentName || 'Untitled'}</td>
                            <td>{sub.domain}</td>
                            <td>{sub.status.toUpperCase()}</td>
                            <td style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                              <button
                                type="button"
                                className="btn btn-orange btn-sm"
                                onClick={() => openEvaluation(sub)}
                              >
                                Review &amp; Score
                              </button>
                              {sub.team && sub.team.status !== 'shortlisted' && (
                                <button
                                  type="button"
                                  className="btn btn-outline-light btn-sm"
                                  onClick={() => handleTeamUpdate(sub.team._id, 'shortlisted')}
                                >
                                  Shortlist Team
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {evalTarget && (
                  <form className="portal-card" style={{ marginTop: '22px', borderColor: 'var(--orange)' }} onSubmit={saveEvaluation}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                      <h3 className="font-heading" style={{ margin: 0 }}>
                        Evaluate: {evalTarget.agentName || 'Untitled'} ({evalTarget.team?.teamName})
                      </h3>
                      <button type="button" className="btn btn-outline-light btn-sm" onClick={() => setEvalTarget(null)}>
                        Close
                      </button>
                    </div>

                    <div style={{ display: 'grid', gap: '10px', marginBottom: '18px', fontSize: '13.5px', color: 'var(--concrete)' }}>
                      <div><strong>Problem:</strong> {evalTarget.problemStatement}</div>
                      <div><strong>Architecture:</strong> {evalTarget.architectureOverview}</div>
                      <div><strong>Reason → Plan → Act:</strong> {evalTarget.reasoningWorkflow}</div>
                      <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                        {evalTarget.proposalUrl && <a href={evalTarget.proposalUrl} target="_blank" rel="noreferrer" className="inline-action-link">Proposal Deck ↗</a>}
                        {evalTarget.repoUrl && <a href={evalTarget.repoUrl} target="_blank" rel="noreferrer" className="inline-action-link">Repository ↗</a>}
                        {evalTarget.demoVideoUrl && <a href={evalTarget.demoVideoUrl} target="_blank" rel="noreferrer" className="inline-action-link">Demo Video ↗</a>}
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px' }}>
                      {[
                        ['reasoningScore', 'Reasoning (0–10)'],
                        ['decisionScore', 'Decision-making (0–10)'],
                        ['autonomyScore', 'Autonomy (0–10)'],
                        ['innovationScore', 'Innovation (0–10)'],
                        ['creativityScore', 'Creativity (0–10)'],
                        ['usefulnessScore', 'Practical Usefulness (0–10)']
                      ].map(([key, label]) => (
                        <div key={key} className="field-group">
                          <label className="field-label">{label}</label>
                          <input
                            type="number"
                            min="0"
                            max="10"
                            step="0.5"
                            className="brutal-input"
                            value={evalForm[key]}
                            onChange={(e) => setEvalForm((p) => ({ ...p, [key]: e.target.value }))}
                          />
                        </div>
                      ))}
                    </div>

                    <div className="field-group">
                      <label className="field-label">Evaluator Feedback</label>
                      <textarea
                        className="brutal-textarea"
                        value={evalForm.feedback}
                        onChange={(e) => setEvalForm((p) => ({ ...p, feedback: e.target.value }))}
                      />
                    </div>

                    <button type="submit" className="btn btn-orange btn-sm">
                      Save Evaluation Scores →
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* TAB 4: ANNOUNCEMENTS */}
            {tab === 'announcements' && (
              <div className="dashboard-grid">
                <form className="portal-card" onSubmit={createAnnouncement}>
                  <span className="eyebrow">PUBLISH ANNOUNCEMENT</span>
                  <div className="field-group">
                    <label className="field-label">Title</label>
                    <input
                      className="brutal-input"
                      value={newAnn.title}
                      onChange={(e) => setNewAnn((p) => ({ ...p, title: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="field-group">
                    <label className="field-label">Category</label>
                    <select
                      className="brutal-select"
                      value={newAnn.category}
                      onChange={(e) => setNewAnn((p) => ({ ...p, category: e.target.value }))}
                    >
                      <option value="general">General</option>
                      <option value="round1">Round 1</option>
                      <option value="shortlist">Shortlist</option>
                      <option value="finals">Finals</option>
                    </select>
                  </div>
                  <div className="field-group">
                    <label className="field-label">Message</label>
                    <textarea
                      className="brutal-textarea"
                      value={newAnn.body}
                      onChange={(e) => setNewAnn((p) => ({ ...p, body: e.target.value }))}
                      required
                    />
                  </div>
                  <label style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '16px', fontSize: '13px' }}>
                    <input
                      type="checkbox"
                      checked={newAnn.pinned}
                      onChange={(e) => setNewAnn((p) => ({ ...p, pinned: e.target.checked }))}
                    />
                    Pin to top of announcements
                  </label>
                  <button type="submit" className="btn btn-orange btn-sm">Publish →</button>
                </form>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {announcements.map((a) => (
                    <div key={a._id} className="portal-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', marginBottom: '8px' }}>
                        <strong>{a.title}</strong>
                        <span className="badge-mono badge-online">{a.category}</span>
                      </div>
                      <p style={{ fontSize: '13.5px', color: 'var(--concrete)', margin: '0 0 12px' }}>{a.body}</p>
                      <button
                        type="button"
                        className="btn btn-outline-light btn-sm"
                        onClick={() => deleteAnnouncement(a._id)}
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: CONTACT INBOX */}
            {tab === 'contacts' && (
              <div>
                {contacts.length === 0 ? (
                  <div className="portal-card">No contact inquiries yet.</div>
                ) : (
                  <div className="data-table-wrap">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Sender</th>
                          <th>Subject &amp; Message</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {contacts.map((c) => (
                          <tr key={c._id}>
                            <td>
                              <strong>{c.name}</strong>
                              <div style={{ fontSize: '12px', color: 'var(--muted-light)' }}>{c.email}</div>
                              {c.organization && (
                                <div style={{ fontSize: '12px', color: 'var(--orange)' }}>{c.organization}</div>
                              )}
                            </td>
                            <td>
                              <strong>{c.subject}</strong>
                              <p style={{ margin: '4px 0 0', color: 'var(--concrete)' }}>{c.message}</p>
                            </td>
                            <td>
                              <select
                                className="brutal-select"
                                value={c.status}
                                onChange={(e) => updateContact(c._id, e.target.value)}
                              >
                                <option value="new">NEW</option>
                                <option value="read">READ</option>
                                <option value="resolved">RESOLVED</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* TAB 6: LIVE EVENT CONFIG (EDITABLE PLACEHOLDERS) */}
            {tab === 'settings' && settings && (
              <form className="portal-card" onSubmit={handleSaveSettingsForm}>
                <span className="eyebrow">EDITABLE EVENT PLACEHOLDERS</span>
                <p style={{ color: 'var(--concrete)', fontSize: '13.5px', marginTop: 0 }}>
                  Replace unconfirmed placeholders as soon as logistics are finalized. Changes update the public homepage immediately.
                </p>

                <div className="form-grid-2">
                  {[
                    ['hostOrganization', 'Host Organization'],
                    ['teamSizePolicy', 'Team Size Policy'],
                    ['registrationFee', 'Registration Fee'],
                    ['venue', 'Offline Finale Venue'],
                    ['prizePool', 'Prize Pool & Track Awards'],
                    ['judgingWeightageNote', 'Judging Rubric Weightages'],
                    ['registrationDeadline', 'Registration Deadline'],
                    ['shortlistDate', 'Shortlist Announcement Date'],
                    ['sponsorsNote', 'Sponsors & Partners Note']
                  ].map(([key, label]) => (
                    <div key={key} className="field-group">
                      <label className="field-label">{label}</label>
                      <input
                        className="brutal-input"
                        value={settings[key] || ''}
                        onChange={(e) => setSettings((p) => ({ ...p, [key]: e.target.value }))}
                      />
                    </div>
                  ))}
                </div>

                <div className="field-group">
                  <label className="field-label">Eligibility Summary</label>
                  <textarea
                    className="brutal-textarea"
                    value={settings.eligibilitySummary || ''}
                    onChange={(e) => setSettings((p) => ({ ...p, eligibilitySummary: e.target.value }))}
                  />
                </div>

                <span className="eyebrow" style={{ marginTop: '14px' }}>ORGANIZING TEAM SLOTS</span>
                {(settings.organizers || []).map((org, idx) => (
                  <div key={idx} className="member-row" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                    <input
                      className="brutal-input"
                      value={org.role}
                      placeholder="Role"
                      onChange={(e) =>
                        setSettings((p) => ({
                          ...p,
                          organizers: p.organizers.map((item, i) =>
                            i === idx ? { ...item, role: e.target.value } : item
                          )
                        }))
                      }
                    />
                    <input
                      className="brutal-input"
                      value={org.name}
                      placeholder="Name"
                      onChange={(e) =>
                        setSettings((p) => ({
                          ...p,
                          organizers: p.organizers.map((item, i) =>
                            i === idx ? { ...item, name: e.target.value } : item
                          )
                        }))
                      }
                    />
                    <input
                      className="brutal-input"
                      value={org.affiliation || ''}
                      placeholder="Affiliation"
                      onChange={(e) =>
                        setSettings((p) => ({
                          ...p,
                          organizers: p.organizers.map((item, i) =>
                            i === idx ? { ...item, affiliation: e.target.value } : item
                          )
                        }))
                      }
                    />
                  </div>
                ))}

                <div style={{ marginTop: '16px' }}>
                  <button type="submit" className="btn btn-orange">
                    Save &amp; Publish Event Settings →
                  </button>
                </div>
              </form>
            )}
          </>
        )}
      </div>
    </main>
  );
}
