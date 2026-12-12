import { db } from '../repositories/dataLayer.js';
import {
  ALLOWED_DOMAINS,
  isNonEmptyString,
  isOptionalValidUrl
} from '../middleware/validate.js';

export async function getMySubmission(req, res, next) {
  try {
    if (!req.user.teamId) {
      return res.status(404).json({ error: 'No team linked to this account.' });
    }
    const submission = await db.submissions.findByTeamId(req.user.teamId);
    return res.json({ submission });
  } catch (err) {
    next(err);
  }
}

export async function upsertMySubmission(req, res, next) {
  try {
    if (!req.user.teamId) {
      return res.status(404).json({ error: 'No team linked to this account.' });
    }

    const settings = await db.settings.get();
    if (!settings.submissionOpen) {
      return res.status(403).json({ error: 'Round 1 submissions are currently closed.' });
    }

    const team = await db.teams.findById(req.user.teamId);
    if (!team) {
      return res.status(404).json({ error: 'Team not found.' });
    }

    const existing = await db.submissions.findByTeamId(team._id);
    if (existing && existing.status === 'evaluated') {
      return res.status(400).json({ error: 'Evaluated submissions are locked.' });
    }

    const {
      agentName = '',
      domain = team.domainInterest,
      problemStatement = '',
      architectureOverview = '',
      reasoningWorkflow = '',
      toolsAndStack = '',
      proposalUrl = '',
      repoUrl = '',
      demoVideoUrl = '',
      status = 'draft'
    } = req.body || {};

    if (!['draft', 'submitted'].includes(status)) {
      return res.status(400).json({ error: 'Status must be draft or submitted.' });
    }

    if (domain && !ALLOWED_DOMAINS.includes(domain)) {
      return res.status(400).json({ error: 'Please select a valid domain.' });
    }

    if (
      !isOptionalValidUrl(proposalUrl) ||
      !isOptionalValidUrl(repoUrl) ||
      !isOptionalValidUrl(demoVideoUrl)
    ) {
      return res.status(400).json({ error: 'All provided URLs must begin with http:// or https://' });
    }

    if (status === 'submitted') {
      if (
        !isNonEmptyString(agentName, 2) ||
        !isNonEmptyString(problemStatement, 20) ||
        !isNonEmptyString(architectureOverview, 20) ||
        !isNonEmptyString(reasoningWorkflow, 20)
      ) {
        return res.status(400).json({
          error:
            'To submit for Round 1, please provide Agent Name, Problem Statement, Architecture Overview, and Reasoning / Decision Loop (min 20 characters each).'
        });
      }
    }

    const payload = {
      agentName: String(agentName).trim(),
      domain: domain || team.domainInterest,
      problemStatement: String(problemStatement).trim(),
      architectureOverview: String(architectureOverview).trim(),
      reasoningWorkflow: String(reasoningWorkflow).trim(),
      toolsAndStack: String(toolsAndStack).trim(),
      proposalUrl: String(proposalUrl).trim(),
      repoUrl: String(repoUrl).trim(),
      demoVideoUrl: String(demoVideoUrl).trim(),
      status: status === 'submitted' ? 'submitted' : 'draft',
      submittedAt: status === 'submitted' ? existing?.submittedAt || new Date().toISOString() : null
    };

    const submission = await db.submissions.upsertForTeam(team._id, payload);

    if (status === 'submitted' && team.status === 'registered') {
      await db.teams.updateById(team._id, { status: 'submitted' });
    }

    return res.json({ submission });
  } catch (err) {
    next(err);
  }
}
