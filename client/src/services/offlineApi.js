import { DEFAULT_SETTINGS } from '../config/eventConfig';

const OFFLINE_DB_KEY = 'agentathon_offline_db_v1';

function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

function createInitialDb() {
  const now = new Date().toISOString();
  return {
    users: [
      {
        _id: 'admin-local-1',
        fullName: 'AGENTATHON Coordinator',
        email: 'admin@agentathon.org',
        password: 'AgentathonAdmin!2027',
        role: 'admin',
        teamId: null,
        createdAt: now
      }
    ],
    teams: [],
    submissions: [],
    announcements: [
      {
        _id: 'ann-local-1',
        title: 'AGENTATHON 2027 Portal Live',
        body: 'Team registrations and Round 1 architecture proposals are open. Round 1 online evaluation is scheduled around 15 January 2027, followed by the tentative one-day offline finale between 26 and 28 January 2027. Any unconfirmed event logistics are marked as Awaiting Confirmation and will be updated here once finalized.',
        category: 'general',
        pinned: true,
        published: true,
        createdAt: now
      }
    ],
    contacts: [],
    settings: { ...DEFAULT_SETTINGS }
  };
}

function loadDb() {
  try {
    const raw = localStorage.getItem(OFFLINE_DB_KEY);
    if (!raw) {
      const seed = createInitialDb();
      localStorage.setItem(OFFLINE_DB_KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw);
  } catch {
    return createInitialDb();
  }
}

function saveDb(db) {
  localStorage.setItem(OFFLINE_DB_KEY, JSON.stringify(db));
}

function getCurrentUser(db, token) {
  if (!token || !token.startsWith('offline:')) return null;
  const userId = token.slice(8);
  return db.users.find((u) => u._id === userId) || null;
}

function safeUser(user) {
  if (!user) return null;
  const { password: _ignored, ...rest } = user;
  return rest;
}

export async function handleOfflineRequest(path, { method = 'GET', body, token } = {}) {
  const db = loadDb();
  const [cleanPath, queryStr = ''] = path.split('?');
  const qs = new URLSearchParams(queryStr);
  const now = new Date().toISOString();

  // PUBLIC ROUTES
  if (cleanPath === '/public/event' && method === 'GET') {
    return {
      settings: db.settings,
      announcements: db.announcements.filter((a) => a.published),
      schedule: {
        round1Date: 'Around 15 January 2027',
        finalRoundDate: '26–28 January 2027 (Tentative)'
      }
    };
  }

  if (cleanPath === '/public/shortlist' && method === 'GET') {
    if (!db.settings.shortlistPublished) {
      return {
        published: false,
        shortlistDate: db.settings.shortlistDate,
        round1Date: 'Around 15 January 2027',
        teams: []
      };
    }
    const teams = db.teams
      .filter((t) => ['shortlisted', 'finalist', 'winner'].includes(t.status))
      .map((t) => {
        const sub = db.submissions.find((s) => s.teamId === t._id);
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
    return {
      published: true,
      shortlistDate: db.settings.shortlistDate,
      round1Date: 'Around 15 January 2027',
      teams
    };
  }

  if (cleanPath === '/public/results' && method === 'GET') {
    if (!db.settings.resultsPublished) {
      return {
        published: false,
        finalRoundDate: '26–28 January 2027 (Tentative)',
        venue: db.settings.venue,
        winners: [],
        finalists: []
      };
    }
    const mapTeam = (t) => {
      const sub = db.submissions.find((s) => s.teamId === t._id);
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
    return {
      published: true,
      finalRoundDate: '26–28 January 2027 (Tentative)',
      venue: db.settings.venue,
      winners: db.teams.filter((t) => t.status === 'winner').map(mapTeam),
      finalists: db.teams.filter((t) => t.status === 'finalist').map(mapTeam)
    };
  }

  if (cleanPath === '/public/contact' && method === 'POST') {
    const { name = '', email = '', organization = '', subject = '', message = '' } = body || {};
    if (name.trim().length < 2 || !email.includes('@') || subject.trim().length < 3 || message.trim().length < 10) {
      throw new Error('Please fill in all required contact fields.');
    }
    const saved = {
      _id: uid(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      organization: organization.trim(),
      subject: subject.trim(),
      message: message.trim(),
      status: 'new',
      createdAt: now
    };
    db.contacts.unshift(saved);
    saveDb(db);
    return {
      message: 'Your inquiry has been logged locally (start the MERN server for MongoDB sync).',
      contactId: saved._id
    };
  }

  // AUTH ROUTES
  if (cleanPath === '/auth/register' && method === 'POST') {
    if (!db.settings.registrationOpen) {
      throw new Error('Team registration is currently closed.');
    }
    const {
      teamName = '',
      institution = '',
      domainInterest = 'Healthcare',
      leaderName = '',
      leaderEmail = '',
      leaderPhone = '',
      password = '',
      members = []
    } = body || {};

    if (teamName.trim().length < 2 || institution.trim().length < 2 || leaderName.trim().length < 2) {
      throw new Error('Please fill in all required team fields.');
    }
    if (!leaderEmail.includes('@') || password.length < 8) {
      throw new Error('Valid email and 8+ character password are required.');
    }

    const emailLower = leaderEmail.trim().toLowerCase();
    if (db.users.some((u) => u.email === emailLower)) {
      throw new Error('An account with this email already exists.');
    }
    if (db.teams.some((t) => t.teamName.toLowerCase() === teamName.trim().toLowerCase())) {
      throw new Error('A team with this name is already registered.');
    }

    const team = {
      _id: uid(),
      teamCode: `AGT-2027-${Math.random().toString(16).slice(2, 6).toUpperCase()}`,
      teamName: teamName.trim(),
      institution: institution.trim(),
      domainInterest,
      leader: {
        fullName: leaderName.trim(),
        email: emailLower,
        phone: leaderPhone.trim(),
        role: 'Team Lead'
      },
      members: Array.isArray(members) ? members : [],
      status: 'registered',
      awardTitle: '',
      createdAt: now
    };
    const user = {
      _id: uid(),
      fullName: leaderName.trim(),
      email: emailLower,
      password,
      role: 'participant',
      teamId: team._id,
      createdAt: now
    };
    db.teams.unshift(team);
    db.users.push(user);
    saveDb(db);
    return { token: `offline:${user._id}`, user: safeUser(user), team };
  }

  if (cleanPath === '/auth/login' && method === 'POST') {
    const emailLower = String(body?.email || '').trim().toLowerCase();
    const password = String(body?.password || '');
    const user = db.users.find((u) => u.email === emailLower && u.password === password);
    if (!user) {
      throw new Error('Invalid email or password.');
    }
    const team = user.teamId ? db.teams.find((t) => t._id === user.teamId) || null : null;
    return { token: `offline:${user._id}`, user: safeUser(user), team };
  }

  const currentUser = getCurrentUser(db, token);
  if (!currentUser) {
    throw new Error('Authentication required.');
  }

  if (cleanPath === '/auth/me' && method === 'GET') {
    const team = currentUser.teamId ? db.teams.find((t) => t._id === currentUser.teamId) || null : null;
    const submission = team ? db.submissions.find((s) => s.teamId === team._id) || null : null;
    return { user: safeUser(currentUser), team, submission };
  }

  // TEAM ROUTES
  if (cleanPath === '/teams/me' && method === 'GET') {
    const team = db.teams.find((t) => t._id === currentUser.teamId);
    if (!team) throw new Error('Team not found.');
    return { team };
  }

  if (cleanPath === '/teams/me' && method === 'PUT') {
    const idx = db.teams.findIndex((t) => t._id === currentUser.teamId);
    if (idx === -1) throw new Error('Team not found.');
    const existing = db.teams[idx];
    db.teams[idx] = {
      ...existing,
      institution: body?.institution ?? existing.institution,
      domainInterest: body?.domainInterest ?? existing.domainInterest,
      leader: body?.leaderPhone ? { ...existing.leader, phone: body.leaderPhone } : existing.leader,
      members: Array.isArray(body?.members) ? body.members : existing.members,
      updatedAt: now
    };
    saveDb(db);
    return { team: db.teams[idx] };
  }

  // SUBMISSION ROUTES
  if (cleanPath === '/submissions/me' && method === 'GET') {
    const submission = db.submissions.find((s) => s.teamId === currentUser.teamId) || null;
    return { submission };
  }

  if (cleanPath === '/submissions/me' && method === 'PUT') {
    if (!db.settings.submissionOpen) throw new Error('Round 1 submissions are currently closed.');
    const idx = db.submissions.findIndex((s) => s.teamId === currentUser.teamId);
    const existing = idx >= 0 ? db.submissions[idx] : null;
    const status = body?.status === 'submitted' ? 'submitted' : 'draft';
    if (
      status === 'submitted' &&
      (!body?.agentName ||
        (body?.problemStatement || '').length < 20 ||
        (body?.architectureOverview || '').length < 20 ||
        (body?.reasoningWorkflow || '').length < 20)
    ) {
      throw new Error('Please fill out Agent Name, Problem Statement, Architecture Overview, and Reasoning Loop (min 20 characters each).');
    }
    const record = {
      _id: existing?._id || uid(),
      teamId: currentUser.teamId,
      round: 'round1',
      ...body,
      status,
      submittedAt: status === 'submitted' ? existing?.submittedAt || now : null,
      evaluation: existing?.evaluation || {},
      updatedAt: now
    };
    if (idx >= 0) db.submissions[idx] = record;
    else db.submissions.unshift(record);

    if (status === 'submitted') {
      const tIdx = db.teams.findIndex((t) => t._id === currentUser.teamId);
      if (tIdx >= 0 && db.teams[tIdx].status === 'registered') {
        db.teams[tIdx].status = 'submitted';
      }
    }
    saveDb(db);
    return { submission: record };
  }

  // ADMIN ROUTES
  if (currentUser.role !== 'admin') {
    throw new Error('Admin access required.');
  }

  if (cleanPath === '/admin/stats' && method === 'GET') {
    const totalParticipants = db.teams.reduce(
      (sum, t) => sum + 1 + (Array.isArray(t.members) ? t.members.length : 0),
      0
    );
    return {
      stats: {
        totalTeams: db.teams.length,
        totalParticipants,
        submittedProposals: db.submissions.filter((s) => s.status !== 'draft').length,
        evaluatedProposals: db.submissions.filter((s) => s.status === 'evaluated').length,
        shortlistedCount: db.teams.filter((t) => ['shortlisted', 'finalist', 'winner'].includes(t.status)).length,
        finalistsCount: db.teams.filter((t) => ['finalist', 'winner'].includes(t.status)).length,
        unreadContacts: db.contacts.filter((c) => c.status === 'new').length,
        totalAnnouncements: db.announcements.length
      },
      settings: db.settings
    };
  }

  if (cleanPath === '/admin/teams' && method === 'GET') {
    const search = (qs.get('search') || '').toLowerCase();
    const status = qs.get('status') || '';
    const teams = db.teams
      .map((t) => ({
        ...t,
        submission: db.submissions.find((s) => s.teamId === t._id) || null
      }))
      .filter((t) => {
        if (status && t.status !== status) return false;
        if (search && !`${t.teamCode} ${t.teamName} ${t.institution}`.toLowerCase().includes(search)) return false;
        return true;
      });
    return { teams };
  }

  if (cleanPath.startsWith('/admin/teams/') && cleanPath.endsWith('/status') && method === 'PATCH') {
    const teamId = cleanPath.split('/')[3];
    const idx = db.teams.findIndex((t) => t._id === teamId);
    if (idx === -1) throw new Error('Team not found.');
    db.teams[idx] = { ...db.teams[idx], ...body, updatedAt: now };
    saveDb(db);
    return { team: db.teams[idx] };
  }

  if (cleanPath === '/admin/submissions' && method === 'GET') {
    return {
      submissions: db.submissions.map((s) => ({
        ...s,
        team: db.teams.find((t) => t._id === s.teamId) || null
      }))
    };
  }

  if (cleanPath.startsWith('/admin/submissions/') && cleanPath.endsWith('/evaluate') && method === 'PUT') {
    const subId = cleanPath.split('/')[3];
    const idx = db.submissions.findIndex((s) => s._id === subId);
    if (idx === -1) throw new Error('Submission not found.');
    db.submissions[idx] = {
      ...db.submissions[idx],
      status: 'evaluated',
      evaluation: { ...body, reviewedAt: now, reviewedBy: currentUser.email }
    };
    saveDb(db);
    return { submission: db.submissions[idx] };
  }

  if (cleanPath === '/admin/announcements' && method === 'GET') {
    return { announcements: db.announcements };
  }

  if (cleanPath === '/admin/announcements' && method === 'POST') {
    const ann = { _id: uid(), published: true, ...body, createdAt: now };
    db.announcements.unshift(ann);
    saveDb(db);
    return { announcement: ann };
  }

  if (cleanPath.startsWith('/admin/announcements/') && method === 'DELETE') {
    const id = cleanPath.split('/')[3];
    db.announcements = db.announcements.filter((a) => a._id !== id);
    saveDb(db);
    return { deleted: true };
  }

  if (cleanPath === '/admin/contacts' && method === 'GET') {
    return { contacts: db.contacts };
  }

  if (cleanPath.startsWith('/admin/contacts/') && method === 'PATCH') {
    const id = cleanPath.split('/')[3];
    const idx = db.contacts.findIndex((c) => c._id === id);
    if (idx === -1) throw new Error('Contact message not found.');
    db.contacts[idx].status = body?.status || db.contacts[idx].status;
    saveDb(db);
    return { contact: db.contacts[idx] };
  }

  if (cleanPath === '/admin/settings' && method === 'GET') {
    return { settings: db.settings };
  }

  if (cleanPath === '/admin/settings' && method === 'PUT') {
    db.settings = { ...db.settings, ...body };
    saveDb(db);
    return { settings: db.settings };
  }

  throw new Error(`Unsupported offline action: ${method} ${cleanPath}`);
}
