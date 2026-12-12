import mongoose from 'mongoose';
import { isMongoConnected, isStrictProduction } from '../config/db.js';
import { readStore as rawReadStore, writeStore as rawWriteStore, newId } from '../config/localStore.js';

function assertLocalFallbackAllowed() {
  if (isStrictProduction()) {
    const err = new Error('Database temporarily disconnected. Please retry in a moment.');
    err.status = 503;
    throw err;
  }
}

function readStore() {
  assertLocalFallbackAllowed();
  return rawReadStore();
}

function writeStore(data) {
  assertLocalFallbackAllowed();
  return rawWriteStore(data);
}
import User from '../models/User.js';
import Team from '../models/Team.js';
import Submission from '../models/Submission.js';
import Announcement from '../models/Announcement.js';
import ContactMessage from '../models/ContactMessage.js';
import EventSettings from '../models/EventSettings.js';

export const DEFAULT_SETTINGS = {
  key: 'primary',
  registrationOpen: true,
  submissionOpen: true,
  shortlistPublished: false,
  resultsPublished: false,
  hostOrganization: '[Host Institution / Organizer — Awaiting Confirmation]',
  eligibilitySummary: 'Open to student builders — exact eligibility rules awaiting confirmation.',
  teamSizePolicy: '[Team Size — Awaiting Confirmation]',
  registrationFee: '[Registration Fee — Awaiting Confirmation]',
  venue: '[Offline Finale Venue — Awaiting Confirmation]',
  prizePool: '[Prize Pool & Track Awards — Awaiting Confirmation]',
  judgingWeightageNote: '[Rubric Weightages — Awaiting Confirmation]',
  registrationDeadline: '[Registration Deadline — Awaiting Confirmation]',
  shortlistDate: '[Shortlist Announcement Date — Awaiting Confirmation]',
  sponsorsNote: '[Sponsors & Partners — Awaiting Confirmation]',
  organizers: [
    { role: 'Lead Organizer', name: '[Name — Awaiting Confirmation]', affiliation: '[Role / Affiliation]' },
    { role: 'Technical Chair', name: '[Name — Awaiting Confirmation]', affiliation: '[Role / Affiliation]' },
    { role: 'Agent Evaluation Lead', name: '[Name — Awaiting Confirmation]', affiliation: '[Role / Affiliation]' },
    { role: 'Operations & Logistics', name: '[Name — Awaiting Confirmation]', affiliation: '[Role / Affiliation]' }
  ]
};

function normalizeDoc(doc) {
  if (!doc) return null;
  const plain = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
  if (plain._id) plain._id = String(plain._id);
  if (plain.teamId) plain.teamId = String(plain.teamId);
  return plain;
}

export const db = {
  users: {
    async findByEmail(email) {
      const normalized = email.trim().toLowerCase();
      if (isMongoConnected()) {
        return normalizeDoc(await User.findOne({ email: normalized }));
      }
      const store = readStore();
      return store.users.find((u) => u.email === normalized) || null;
    },
    async findById(id) {
      if (isMongoConnected()) {
        if (!mongoose.isValidObjectId(id)) return null;
        return normalizeDoc(await User.findById(id));
      }
      const store = readStore();
      return store.users.find((u) => u._id === String(id)) || null;
    },
    async create(payload) {
      const data = { ...payload, email: payload.email.trim().toLowerCase() };
      if (isMongoConnected()) {
        return normalizeDoc(await User.create(data));
      }
      const store = readStore();
      const now = new Date().toISOString();
      const doc = { _id: newId(), ...data, createdAt: now, updatedAt: now };
      store.users.push(doc);
      writeStore(store);
      return doc;
    },
    async updatePasswordById(id, passwordHash) {
      if (isMongoConnected()) {
        if (!mongoose.isValidObjectId(id)) return null;
        return normalizeDoc(
          await User.findByIdAndUpdate(id, { $set: { passwordHash } }, { new: true })
        );
      }
      const store = readStore();
      const idx = store.users.findIndex((u) => u._id === String(id));
      if (idx === -1) return null;
      store.users[idx] = {
        ...store.users[idx],
        passwordHash,
        updatedAt: new Date().toISOString()
      };
      writeStore(store);
      return store.users[idx];
    }
  },

  teams: {
    async findById(id) {
      if (!id) return null;
      if (isMongoConnected()) {
        if (!mongoose.isValidObjectId(id)) return null;
        return normalizeDoc(await Team.findById(id));
      }
      const store = readStore();
      return store.teams.find((t) => t._id === String(id)) || null;
    },
    async findByName(teamName) {
      const lower = teamName.trim().toLowerCase();
      if (isMongoConnected()) {
        return normalizeDoc(await Team.findOne({ teamNameLower: lower }));
      }
      const store = readStore();
      return store.teams.find((t) => t.teamNameLower === lower) || null;
    },
    async findByCode(teamCode) {
      if (isMongoConnected()) {
        return normalizeDoc(await Team.findOne({ teamCode }));
      }
      const store = readStore();
      return store.teams.find((t) => t.teamCode === teamCode) || null;
    },
    async findByMemberEmail(email) {
      const normalized = email.trim().toLowerCase();
      if (isMongoConnected()) {
        return normalizeDoc(await Team.findOne({ 'members.email': normalized }));
      }
      const store = readStore();
      return (
        store.teams.find(
          (t) => Array.isArray(t.members) && t.members.some((m) => m.email === normalized)
        ) || null
      );
    },
    async listAll() {
      if (isMongoConnected()) {
        const docs = await Team.find().sort({ createdAt: -1 });
        return docs.map(normalizeDoc);
      }
      const store = readStore();
      return [...store.teams].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },
    async create(payload) {
      const data = {
        status: 'registered',
        awardTitle: '',
        adminNotes: '',
        members: [],
        ...payload,
        teamNameLower: payload.teamName.trim().toLowerCase()
      };
      if (isMongoConnected()) {
        return normalizeDoc(await Team.create(data));
      }
      const store = readStore();
      const now = new Date().toISOString();
      const doc = { _id: newId(), ...data, createdAt: now, updatedAt: now };
      store.teams.push(doc);
      writeStore(store);
      return doc;
    },
    async updateById(id, patch) {
      if (isMongoConnected()) {
        if (!mongoose.isValidObjectId(id)) return null;
        return normalizeDoc(
          await Team.findByIdAndUpdate(id, { $set: patch }, { new: true, runValidators: true })
        );
      }
      const store = readStore();
      const idx = store.teams.findIndex((t) => t._id === String(id));
      if (idx === -1) return null;
      store.teams[idx] = {
        ...store.teams[idx],
        ...patch,
        updatedAt: new Date().toISOString()
      };
      writeStore(store);
      return store.teams[idx];
    }
  },

  submissions: {
    async findByTeamId(teamId) {
      if (!teamId) return null;
      if (isMongoConnected()) {
        if (!mongoose.isValidObjectId(teamId)) return null;
        return normalizeDoc(await Submission.findOne({ teamId }));
      }
      const store = readStore();
      return store.submissions.find((s) => s.teamId === String(teamId)) || null;
    },
    async findById(id) {
      if (isMongoConnected()) {
        if (!mongoose.isValidObjectId(id)) return null;
        return normalizeDoc(await Submission.findById(id));
      }
      const store = readStore();
      return store.submissions.find((s) => s._id === String(id)) || null;
    },
    async listAll() {
      if (isMongoConnected()) {
        const docs = await Submission.find().sort({ updatedAt: -1 });
        return docs.map(normalizeDoc);
      }
      const store = readStore();
      return [...store.submissions].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    },
    async upsertForTeam(teamId, payload) {
      if (isMongoConnected()) {
        const doc = await Submission.findOneAndUpdate(
          { teamId },
          { $set: { ...payload, teamId, round: 'round1' } },
          { new: true, upsert: true, setDefaultsOnInsert: true, runValidators: true }
        );
        return normalizeDoc(doc);
      }
      const store = readStore();
      const now = new Date().toISOString();
      const idx = store.submissions.findIndex((s) => s.teamId === String(teamId));
      if (idx === -1) {
        const doc = {
          _id: newId(),
          teamId: String(teamId),
          round: 'round1',
          agentName: '',
          domain: '',
          problemStatement: '',
          architectureOverview: '',
          reasoningWorkflow: '',
          toolsAndStack: '',
          proposalUrl: '',
          repoUrl: '',
          demoVideoUrl: '',
          status: 'draft',
          submittedAt: null,
          evaluation: {
            reasoningScore: null,
            decisionScore: null,
            autonomyScore: null,
            innovationScore: null,
            creativityScore: null,
            usefulnessScore: null,
            feedback: '',
            reviewedAt: null,
            reviewedBy: ''
          },
          ...payload,
          createdAt: now,
          updatedAt: now
        };
        store.submissions.push(doc);
        writeStore(store);
        return doc;
      }
      store.submissions[idx] = {
        ...store.submissions[idx],
        ...payload,
        updatedAt: now
      };
      writeStore(store);
      return store.submissions[idx];
    },
    async updateById(id, patch) {
      if (isMongoConnected()) {
        if (!mongoose.isValidObjectId(id)) return null;
        return normalizeDoc(
          await Submission.findByIdAndUpdate(id, { $set: patch }, { new: true, runValidators: true })
        );
      }
      const store = readStore();
      const idx = store.submissions.findIndex((s) => s._id === String(id));
      if (idx === -1) return null;
      store.submissions[idx] = {
        ...store.submissions[idx],
        ...patch,
        updatedAt: new Date().toISOString()
      };
      writeStore(store);
      return store.submissions[idx];
    }
  },

  announcements: {
    async listPublished() {
      if (isMongoConnected()) {
        const docs = await Announcement.find({ published: true }).sort({ pinned: -1, createdAt: -1 });
        return docs.map(normalizeDoc);
      }
      const store = readStore();
      return store.announcements
        .filter((a) => a.published)
        .sort((a, b) => Number(b.pinned) - Number(a.pinned) || new Date(b.createdAt) - new Date(a.createdAt));
    },
    async listAll() {
      if (isMongoConnected()) {
        const docs = await Announcement.find().sort({ pinned: -1, createdAt: -1 });
        return docs.map(normalizeDoc);
      }
      const store = readStore();
      return [...store.announcements].sort(
        (a, b) => Number(b.pinned) - Number(a.pinned) || new Date(b.createdAt) - new Date(a.createdAt)
      );
    },
    async create(payload) {
      const data = {
        category: 'general',
        pinned: false,
        published: true,
        authorId: '',
        ...payload
      };
      if (isMongoConnected()) {
        return normalizeDoc(await Announcement.create(data));
      }
      const store = readStore();
      const now = new Date().toISOString();
      const doc = { _id: newId(), ...data, createdAt: now, updatedAt: now };
      store.announcements.push(doc);
      writeStore(store);
      return doc;
    },
    async updateById(id, patch) {
      if (isMongoConnected()) {
        if (!mongoose.isValidObjectId(id)) return null;
        return normalizeDoc(
          await Announcement.findByIdAndUpdate(id, { $set: patch }, { new: true, runValidators: true })
        );
      }
      const store = readStore();
      const idx = store.announcements.findIndex((a) => a._id === String(id));
      if (idx === -1) return null;
      store.announcements[idx] = {
        ...store.announcements[idx],
        ...patch,
        updatedAt: new Date().toISOString()
      };
      writeStore(store);
      return store.announcements[idx];
    },
    async deleteById(id) {
      if (isMongoConnected()) {
        if (!mongoose.isValidObjectId(id)) return false;
        const doc = await Announcement.findByIdAndDelete(id);
        return Boolean(doc);
      }
      const store = readStore();
      const next = store.announcements.filter((a) => a._id !== String(id));
      if (next.length === store.announcements.length) return false;
      store.announcements = next;
      writeStore(store);
      return true;
    }
  },

  contacts: {
    async listAll() {
      if (isMongoConnected()) {
        const docs = await ContactMessage.find().sort({ createdAt: -1 });
        return docs.map(normalizeDoc);
      }
      const store = readStore();
      return [...store.contacts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },
    async create(payload) {
      const data = { status: 'new', organization: '', ...payload };
      if (isMongoConnected()) {
        return normalizeDoc(await ContactMessage.create(data));
      }
      const store = readStore();
      const now = new Date().toISOString();
      const doc = { _id: newId(), ...data, createdAt: now, updatedAt: now };
      store.contacts.push(doc);
      writeStore(store);
      return doc;
    },
    async updateStatus(id, status) {
      if (isMongoConnected()) {
        if (!mongoose.isValidObjectId(id)) return null;
        return normalizeDoc(
          await ContactMessage.findByIdAndUpdate(id, { $set: { status } }, { new: true, runValidators: true })
        );
      }
      const store = readStore();
      const idx = store.contacts.findIndex((c) => c._id === String(id));
      if (idx === -1) return null;
      store.contacts[idx] = {
        ...store.contacts[idx],
        status,
        updatedAt: new Date().toISOString()
      };
      writeStore(store);
      return store.contacts[idx];
    }
  },

  settings: {
    async get() {
      if (isMongoConnected()) {
        let doc = await EventSettings.findOne({ key: 'primary' });
        if (!doc) {
          doc = await EventSettings.create(DEFAULT_SETTINGS);
        }
        return normalizeDoc(doc);
      }
      const store = readStore();
      if (!store.settings.length) {
        const now = new Date().toISOString();
        const doc = { _id: newId(), ...structuredClone(DEFAULT_SETTINGS), createdAt: now, updatedAt: now };
        store.settings.push(doc);
        writeStore(store);
        return doc;
      }
      return store.settings[0];
    },
    async update(patch) {
      if (isMongoConnected()) {
        const doc = await EventSettings.findOneAndUpdate(
          { key: 'primary' },
          { $set: patch },
          { new: true, upsert: true, setDefaultsOnInsert: true, runValidators: true }
        );
        return normalizeDoc(doc);
      }
      const store = readStore();
      const now = new Date().toISOString();
      if (!store.settings.length) {
        const doc = {
          _id: newId(),
          ...structuredClone(DEFAULT_SETTINGS),
          ...patch,
          createdAt: now,
          updatedAt: now
        };
        store.settings.push(doc);
        writeStore(store);
        return doc;
      }
      store.settings[0] = {
        ...store.settings[0],
        ...patch,
        updatedAt: now
      };
      writeStore(store);
      return store.settings[0];
    }
  }
};
