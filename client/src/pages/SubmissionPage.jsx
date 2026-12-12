import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEvent } from '../context/EventContext';
import { submissionApi } from '../services/api';

const DOMAIN_OPTIONS = [
  'Healthcare',
  'Education',
  'Agriculture',
  'Finance',
  'Smart Cities',
  'Environment',
  'Open Innovation'
];

export default function SubmissionPage() {
  const { team, submission, setSubmission, refreshProfile } = useAuth();
  const { settings } = useEvent();

  const [form, setForm] = useState({
    agentName: '',
    domain: 'Healthcare',
    problemStatement: '',
    architectureOverview: '',
    reasoningWorkflow: '',
    toolsAndStack: '',
    proposalUrl: '',
    repoUrl: '',
    demoVideoUrl: ''
  });
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  useEffect(() => {
    if (submission) {
      setForm({
        agentName: submission.agentName || '',
        domain: submission.domain || team?.domainInterest || 'Healthcare',
        problemStatement: submission.problemStatement || '',
        architectureOverview: submission.architectureOverview || '',
        reasoningWorkflow: submission.reasoningWorkflow || '',
        toolsAndStack: submission.toolsAndStack || '',
        proposalUrl: submission.proposalUrl || '',
        repoUrl: submission.repoUrl || '',
        demoVideoUrl: submission.demoVideoUrl || ''
      });
    } else if (team?.domainInterest) {
      setForm((prev) => ({ ...prev, domain: team.domainInterest }));
    }
  }, [submission, team]);

  const handleField = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async (targetStatus) => {
    setSaving(true);
    setFeedback({ type: '', text: '' });
    try {
      const res = await submissionApi.saveMine({ ...form, status: targetStatus });
      setSubmission(res.submission);
      await refreshProfile();
      setFeedback({
        type: 'success',
        text:
          targetStatus === 'submitted'
            ? 'Round 1 AI Agent proposal submitted for online evaluation.'
            : 'Draft saved successfully.'
      });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Could not save submission.' });
    } finally {
      setSaving(false);
    }
  };

  const isLocked = submission?.status === 'evaluated';

  return (
    <main className="portal-page portal-page-paper">
      <div className="container">
        <div className="auth-shell">
          <div className="portal-header">
            <div>
              <span className="eyebrow">PHASE 01 / ROUND 1 SUBMISSION (ONLINE — AROUND 15 JAN 2027)</span>
              <h1 className="section-title-display" style={{ marginBottom: 0 }}>
                AI AGENT PROPOSAL.
              </h1>
            </div>
            <Link to="/dashboard" className="btn btn-outline-dark btn-sm">
              ← Back to Dashboard
            </Link>
          </div>

          {!settings.submissionOpen && (
            <div className="alert-box alert-error">
              Round 1 submissions are currently closed by the organizing team.
            </div>
          )}

          {submission?.status === 'evaluated' && (
            <div className="portal-card-paper" style={{ marginBottom: '20px', backgroundColor: '#111111', color: '#F4F0E8' }}>
              <span className="eyebrow">ROUND 1 EVALUATION COMPLETED</span>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px', marginBottom: '12px' }}>
                <div>Reasoning: <strong style={{ color: 'var(--orange)' }}>{submission.evaluation?.reasoningScore ?? '—'}/10</strong></div>
                <div>Decision-making: <strong style={{ color: 'var(--orange)' }}>{submission.evaluation?.decisionScore ?? '—'}/10</strong></div>
                <div>Autonomy: <strong style={{ color: 'var(--orange)' }}>{submission.evaluation?.autonomyScore ?? '—'}/10</strong></div>
                <div>Innovation: <strong style={{ color: 'var(--orange)' }}>{submission.evaluation?.innovationScore ?? '—'}/10</strong></div>
                <div>Creativity: <strong style={{ color: 'var(--orange)' }}>{submission.evaluation?.creativityScore ?? '—'}/10</strong></div>
                <div>Usefulness: <strong style={{ color: 'var(--orange)' }}>{submission.evaluation?.usefulnessScore ?? '—'}/10</strong></div>
              </div>
              {submission.evaluation?.feedback && (
                <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--concrete)' }}>
                  <strong>Feedback:</strong> {submission.evaluation.feedback}
                </p>
              )}
            </div>
          )}

          <div className="portal-card-paper">
            {feedback.text && (
              <div className={`alert-box ${feedback.type === 'success' ? 'alert-success' : 'alert-error'}`}>
                {feedback.text}
              </div>
            )}

            <div className="form-grid-2">
              <div className="field-group">
                <label className="field-label" htmlFor="agentName">Agent Name *</label>
                <input
                  id="agentName"
                  name="agentName"
                  className="paper-input"
                  value={form.agentName}
                  onChange={handleField}
                  disabled={isLocked}
                  placeholder="e.g. TriageFlow Autonomous Agent"
                />
              </div>
              <div className="field-group">
                <label className="field-label" htmlFor="domain">Target Domain *</label>
                <select
                  id="domain"
                  name="domain"
                  className="paper-select"
                  value={form.domain}
                  onChange={handleField}
                  disabled={isLocked}
                >
                  {DOMAIN_OPTIONS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="problemStatement">Real-World Problem Statement *</label>
              <textarea
                id="problemStatement"
                name="problemStatement"
                className="paper-textarea"
                value={form.problemStatement}
                onChange={handleField}
                disabled={isLocked}
                placeholder="Describe the concrete problem, constraints, and why an autonomous agent outperforms a static workflow."
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="architectureOverview">Agent Architecture &amp; Autonomy Boundaries *</label>
              <textarea
                id="architectureOverview"
                name="architectureOverview"
                className="paper-textarea"
                value={form.architectureOverview}
                onChange={handleField}
                disabled={isLocked}
                placeholder="Detail memory, planner modules, guardrails, human-in-the-loop triggers, and outcome verification."
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="reasoningWorkflow">Reason → Plan → Act Loop *</label>
              <textarea
                id="reasoningWorkflow"
                name="reasoningWorkflow"
                className="paper-textarea"
                value={form.reasoningWorkflow}
                onChange={handleField}
                disabled={isLocked}
                placeholder="Walk step-by-step through how the agent observes inputs, decides next actions, and calls external tools."
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="toolsAndStack">Models, Frameworks &amp; External Tools</label>
              <input
                id="toolsAndStack"
                name="toolsAndStack"
                className="paper-input"
                value={form.toolsAndStack}
                onChange={handleField}
                disabled={isLocked}
                placeholder="e.g. LangGraph, Tool Calling APIs, Python, Node, Vector Store..."
              />
            </div>

            <div className="form-grid-2">
              <div className="field-group">
                <label className="field-label" htmlFor="proposalUrl">Proposal Deck / PDF Link (https://)</label>
                <input
                  id="proposalUrl"
                  name="proposalUrl"
                  type="url"
                  className="paper-input"
                  value={form.proposalUrl}
                  onChange={handleField}
                  disabled={isLocked}
                  placeholder="https://..."
                />
              </div>
              <div className="field-group">
                <label className="field-label" htmlFor="repoUrl">Repository / Prototype Link (https://)</label>
                <input
                  id="repoUrl"
                  name="repoUrl"
                  type="url"
                  className="paper-input"
                  value={form.repoUrl}
                  onChange={handleField}
                  disabled={isLocked}
                  placeholder="https://github.com/..."
                />
              </div>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="demoVideoUrl">Architecture Walkthrough / Demo Video Link (https://)</label>
              <input
                id="demoVideoUrl"
                name="demoVideoUrl"
                type="url"
                className="paper-input"
                value={form.demoVideoUrl}
                onChange={handleField}
                disabled={isLocked}
                placeholder="https://..."
              />
            </div>

            {!isLocked && settings.submissionOpen && (
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', flexWrap: 'wrap', marginTop: '12px' }}>
                <button
                  type="button"
                  className="btn btn-outline-dark"
                  disabled={saving}
                  onClick={() => handleSave('draft')}
                >
                  SAVE DRAFT
                </button>
                <button
                  type="button"
                  className="btn btn-orange"
                  disabled={saving}
                  onClick={() => handleSave('submitted')}
                >
                  {saving ? 'SUBMITTING...' : 'SUBMIT FOR ROUND 1 →'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
