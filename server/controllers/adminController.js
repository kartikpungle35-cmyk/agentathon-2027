import { db } from '../repositories/dataLayer.js';
import { ALLOWED_TEAM_STATUSES, isNonEmptyString } from '../middleware/validate.js';

export async function getStats(_req, res, next) {
  try {
    const [teams, submissions, contacts, announcements, settings] = await Promise.all([
      db.teams.listAll(),
      db.submissions.listAll(),
      db.contacts.listAll(),
      db.announcements.listAll(),
      db.settings.get()
    ]);

    const totalParticipants = teams.reduce(
      (sum, t) => sum + 1 + (Array.isArray(t.members) ? t.members.length : 0),
      0
    );

    const submittedProposals = submissions.filter((s) => s.status !== 'draft').length;
    const evaluatedProposals = submissions.filter((s) => s.status === 'evaluated').length;
    const shortlistedCount = teams.filter((t) =>
      ['shortlisted', 'finalist', 'winner'].includes(t.status)
    ).length;
    const finalistsCount = teams.filter((t) => ['finalist', 'winner'].includes(t.status)).length;
    const unreadContacts = contacts.filter((c) => c.status === 'new').length;

    return res.json({
      stats: {
        totalTeams: teams.length,
        totalParticipants,
        submittedProposals,
        evaluatedProposals,
        shortlistedCount,
        finalistsCount,
        unreadContacts,
        totalAnnouncements: announcements.length
      },
      settings
    });
  } catch (err) {
    next(err);
  }
}

export async function listTeams(req, res, next) {
  try {
    const { search = '', status = '', domain = '' } = req.query;
    const [teams, submissions] = await Promise.all([db.teams.listAll(), db.submissions.listAll()]);
    const subByTeam = new Map(submissions.map((s) => [String(s.teamId), s]));

    const q = String(search).trim().toLowerCase();
    const filtered = teams
      .map((t) => ({
        ...t,
        submission: subByTeam.get(String(t._id)) || null
      }))
      .filter((t) => {
        if (status && t.status !== status) return false;
        if (domain && t.domainInterest !== domain) return false;
        if (q) {
          const hay = `${t.teamCode} ${t.teamName} ${t.institution} ${t.leader?.fullName || ''} ${t.leader?.email || ''} ${t.submission?.agentName || ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

    return res.json({ teams: filtered });
  } catch (err) {
    next(err);
  }
}

export async function updateTeamStatus(req, res, next) {
  try {
    const { status, awardTitle, adminNotes } = req.body || {};
    const patch = {};

    if (status !== undefined) {
      if (!ALLOWED_TEAM_STATUSES.includes(status)) {
        return res.status(400).json({ error: 'Invalid team status.' });
      }
      patch.status = status;
    }
    if (awardTitle !== undefined) {
      patch.awardTitle = String(awardTitle).trim();
    }
    if (adminNotes !== undefined) {
      patch.adminNotes = String(adminNotes).trim();
    }

    const updated = await db.teams.updateById(req.params.id, patch);
    if (!updated) {
      return res.status(404).json({ error: 'Team not found.' });
    }
    return res.json({ team: updated });
  } catch (err) {
    next(err);
  }
}

export async function listSubmissions(_req, res, next) {
  try {
    const [submissions, teams] = await Promise.all([db.submissions.listAll(), db.teams.listAll()]);
    const teamMap = new Map(teams.map((t) => [String(t._id), t]));
    const enriched = submissions.map((s) => ({
      ...s,
      team: teamMap.get(String(s.teamId)) || null
    }));
    return res.json({ submissions: enriched });
  } catch (err) {
    next(err);
  }
}

export async function evaluateSubmission(req, res, next) {
  try {
    const existing = await db.submissions.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ error: 'Submission not found.' });
    }

    const {
      reasoningScore,
      decisionScore,
      autonomyScore,
      innovationScore,
      creativityScore,
      usefulnessScore,
      feedback = ''
    } = req.body || {};

    const parseScore = (val) => {
      if (val === '' || val === null || val === undefined) return null;
      const n = Number(val);
      if (Number.isNaN(n) || n < 0 || n > 10) return 'INVALID';
      return Math.round(n * 10) / 10;
    };

    const scores = {
      reasoningScore: parseScore(reasoningScore),
      decisionScore: parseScore(decisionScore),
      autonomyScore: parseScore(autonomyScore),
      innovationScore: parseScore(innovationScore),
      creativityScore: parseScore(creativityScore),
      usefulnessScore: parseScore(usefulnessScore)
    };

    if (Object.values(scores).includes('INVALID')) {
      return res.status(400).json({ error: 'All criterion scores must be numbers between 0 and 10.' });
    }

    const updated = await db.submissions.updateById(existing._id, {
      status: 'evaluated',
      evaluation: {
        ...scores,
        feedback: String(feedback).trim(),
        reviewedAt: new Date().toISOString(),
        reviewedBy: req.user.email
      }
    });

    return res.json({ submission: updated });
  } catch (err) {
    next(err);
  }
}

export async function listAnnouncements(_req, res, next) {
  try {
    const announcements = await db.announcements.listAll();
    return res.json({ announcements });
  } catch (err) {
    next(err);
  }
}

export async function createAnnouncement(req, res, next) {
  try {
    const { title, body, category = 'general', pinned = false, published = true } = req.body || {};
    if (!isNonEmptyString(title, 3) || !isNonEmptyString(body, 5)) {
      return res.status(400).json({ error: 'Title and message body are required.' });
    }
    const created = await db.announcements.create({
      title: title.trim(),
      body: body.trim(),
      category: ['general', 'round1', 'shortlist', 'finals'].includes(category)
        ? category
        : 'general',
      pinned: Boolean(pinned),
      published: Boolean(published),
      authorId: req.user._id
    });
    return res.status(201).json({ announcement: created });
  } catch (err) {
    next(err);
  }
}

export async function updateAnnouncement(req, res, next) {
  try {
    const { title, body, category, pinned, published } = req.body || {};
    const patch = {};
    if (title !== undefined) patch.title = String(title).trim();
    if (body !== undefined) patch.body = String(body).trim();
    if (category !== undefined) patch.category = category;
    if (pinned !== undefined) patch.pinned = Boolean(pinned);
    if (published !== undefined) patch.published = Boolean(published);

    const updated = await db.announcements.updateById(req.params.id, patch);
    if (!updated) {
      return res.status(404).json({ error: 'Announcement not found.' });
    }
    return res.json({ announcement: updated });
  } catch (err) {
    next(err);
  }
}

export async function deleteAnnouncement(req, res, next) {
  try {
    const deleted = await db.announcements.deleteById(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Announcement not found.' });
    }
    return res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
}

export async function listContacts(_req, res, next) {
  try {
    const contacts = await db.contacts.listAll();
    return res.json({ contacts });
  } catch (err) {
    next(err);
  }
}

export async function updateContactStatus(req, res, next) {
  try {
    const { status } = req.body || {};
    if (!['new', 'read', 'resolved'].includes(status)) {
      return res.status(400).json({ error: 'Status must be new, read, or resolved.' });
    }
    const updated = await db.contacts.updateStatus(req.params.id, status);
    if (!updated) {
      return res.status(404).json({ error: 'Message not found.' });
    }
    return res.json({ contact: updated });
  } catch (err) {
    next(err);
  }
}

export async function getSettings(_req, res, next) {
  try {
    const settings = await db.settings.get();
    return res.json({ settings });
  } catch (err) {
    next(err);
  }
}

export async function updateSettings(req, res, next) {
  try {
    const allowedFields = [
      'registrationOpen',
      'submissionOpen',
      'shortlistPublished',
      'resultsPublished',
      'hostOrganization',
      'eligibilitySummary',
      'teamSizePolicy',
      'registrationFee',
      'venue',
      'prizePool',
      'judgingWeightageNote',
      'registrationDeadline',
      'shortlistDate',
      'sponsorsNote',
      'organizers'
    ];

    const patch = {};
    for (const key of allowedFields) {
      if (req.body?.[key] !== undefined) {
        if (key === 'organizers' && Array.isArray(req.body.organizers)) {
          patch.organizers = req.body.organizers.map((o) => ({
            role: String(o?.role || '').trim() || 'Coordinator',
            name: String(o?.name || '').trim() || '[Name — Awaiting Confirmation]',
            affiliation: String(o?.affiliation || '').trim()
          }));
        } else if (typeof req.body[key] === 'boolean') {
          patch[key] = req.body[key];
        } else {
          patch[key] = String(req.body[key]).trim();
        }
      }
    }

    const settings = await db.settings.update(patch);
    return res.json({ settings });
  } catch (err) {
    next(err);
  }
}
