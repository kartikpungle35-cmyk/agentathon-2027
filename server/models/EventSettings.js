import mongoose from 'mongoose';

const organizerSchema = new mongoose.Schema(
  {
    role: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    affiliation: { type: String, default: '', trim: true }
  },
  { _id: false }
);

const eventSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'primary', unique: true },
    registrationOpen: { type: Boolean, default: true },
    submissionOpen: { type: Boolean, default: true },
    shortlistPublished: { type: Boolean, default: false },
    resultsPublished: { type: Boolean, default: false },
    hostOrganization: {
      type: String,
      default: '[Host Institution / Organizer — Awaiting Confirmation]'
    },
    eligibilitySummary: {
      type: String,
      default: 'Open to student builders — exact eligibility rules awaiting confirmation.'
    },
    teamSizePolicy: {
      type: String,
      default: '[Team Size — Awaiting Confirmation]'
    },
    registrationFee: {
      type: String,
      default: '[Registration Fee — Awaiting Confirmation]'
    },
    venue: {
      type: String,
      default: '[Offline Finale Venue — Awaiting Confirmation]'
    },
    prizePool: {
      type: String,
      default: '[Prize Pool & Track Awards — Awaiting Confirmation]'
    },
    judgingWeightageNote: {
      type: String,
      default: '[Rubric Weightages — Awaiting Confirmation]'
    },
    registrationDeadline: {
      type: String,
      default: '[Registration Deadline — Awaiting Confirmation]'
    },
    shortlistDate: {
      type: String,
      default: '[Shortlist Announcement Date — Awaiting Confirmation]'
    },
    sponsorsNote: {
      type: String,
      default: '[Sponsors & Partners — Awaiting Confirmation]'
    },
    organizers: {
      type: [organizerSchema],
      default: [
        { role: 'Lead Organizer', name: '[Name — Awaiting Confirmation]', affiliation: '[Role / Affiliation]' },
        { role: 'Technical Chair', name: '[Name — Awaiting Confirmation]', affiliation: '[Role / Affiliation]' },
        { role: 'Agent Evaluation Lead', name: '[Name — Awaiting Confirmation]', affiliation: '[Role / Affiliation]' },
        { role: 'Operations & Logistics', name: '[Name — Awaiting Confirmation]', affiliation: '[Role / Affiliation]' }
      ]
    }
  },
  { timestamps: true }
);

const EventSettings = mongoose.model('EventSettings', eventSettingsSchema);
export default EventSettings;
