import { db } from '../repositories/dataLayer.js';
import { isNonEmptyString, isValidEmail } from '../middleware/validate.js';

export async function getEvent(_req, res, next) {
  try {
    const settings = await db.settings.get();
    const announcements = await db.announcements.listPublished();
    return res.json({
      settings,
      announcements,
      schedule: {
        round1Date: 'Around 15 January 2027',
        finalRoundDate: '26–28 January 2027 (Tentative)'
      }
    });
  } catch (err) {
    next(err);
  }
}

export async function getShortlist(_req, res, next) {
  try {
    const settings = await db.settings.get();
    if (!settings.shortlistPublished) {
      return res.json({
        published: false,
        shortlistDate: settings.shortlistDate,
        round1Date: 'Around 15 January 2027',
        teams: []
      });
    }

    const [allTeams, allSubmissions] = await Promise.all([
      db.teams.listAll(),
      db.submissions.listAll()
    ]);

    const subByTeam = new Map(allSubmissions.map((s) => [String(s.teamId), s]));
    const shortlisted = allTeams
      .filter((t) => ['shortlisted', 'finalist', 'winner'].includes(t.status))
      .map((t) => {
        const sub = subByTeam.get(String(t._id));
        return {
          _id: t._id,
          teamCode: t.teamCode,
          teamName: t.teamName,
          institution: t.institution,
          domain: sub?.domain || t.domainInterest,
          agentName: sub?.agentName || '[Agent Proposal]',
          status: t.status
        };
      });

    return res.json({
      published: true,
      shortlistDate: settings.shortlistDate,
      round1Date: 'Around 15 January 2027',
      teams: shortlisted
    });
  } catch (err) {
    next(err);
  }
}

export async function getResults(_req, res, next) {
  try {
    const settings = await db.settings.get();
    if (!settings.resultsPublished) {
      return res.json({
        published: false,
        finalRoundDate: '26–28 January 2027 (Tentative)',
        venue: settings.venue,
        winners: [],
        finalists: []
      });
    }

    const [allTeams, allSubmissions] = await Promise.all([
      db.teams.listAll(),
      db.submissions.listAll()
    ]);
    const subByTeam = new Map(allSubmissions.map((s) => [String(s.teamId), s]));

    const mapPublicRecord = (t) => {
      const sub = subByTeam.get(String(t._id));
      return {
        _id: t._id,
        teamCode: t.teamCode,
        teamName: t.teamName,
        institution: t.institution,
        domain: sub?.domain || t.domainInterest,
        agentName: sub?.agentName || '[Agent Project]',
        awardTitle: t.awardTitle || (t.status === 'winner' ? 'AGENTATHON Winner' : 'Finalist'),
        status: t.status
      };
    };

    const winners = allTeams.filter((t) => t.status === 'winner').map(mapPublicRecord);
    const finalists = allTeams.filter((t) => t.status === 'finalist').map(mapPublicRecord);

    return res.json({
      published: true,
      finalRoundDate: '26–28 January 2027 (Tentative)',
      venue: settings.venue,
      winners,
      finalists
    });
  } catch (err) {
    next(err);
  }
}

export async function createContact(req, res, next) {
  try {
    const { name, email, organization = '', subject, message } = req.body || {};

    if (!isNonEmptyString(name, 2)) {
      return res.status(400).json({ error: 'Please enter your full name.' });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (!isNonEmptyString(subject, 3)) {
      return res.status(400).json({ error: 'Please include a brief subject.' });
    }
    if (!isNonEmptyString(message, 10)) {
      return res.status(400).json({ error: 'Message must be at least 10 characters.' });
    }

    const saved = await db.contacts.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      organization: String(organization).trim(),
      subject: subject.trim(),
      message: message.trim()
    });

    return res.status(201).json({
      message: 'Your inquiry has been logged for the organizing committee.',
      contactId: saved._id
    });
  } catch (err) {
    next(err);
  }
}
