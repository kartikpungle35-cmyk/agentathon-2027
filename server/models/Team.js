import mongoose from 'mongoose';

const memberSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    role: { type: String, default: 'Builder', trim: true }
  },
  { _id: false }
);

const teamSchema = new mongoose.Schema(
  {
    teamCode: { type: String, required: true, unique: true, trim: true },
    teamName: { type: String, required: true, trim: true },
    teamNameLower: { type: String, required: true, unique: true, lowercase: true, trim: true },
    institution: { type: String, required: true, trim: true },
    domainInterest: { type: String, required: true, trim: true },
    leader: {
      fullName: { type: String, required: true, trim: true },
      email: { type: String, required: true, lowercase: true, trim: true },
      phone: { type: String, required: true, trim: true },
      role: { type: String, default: 'Team Lead', trim: true }
    },
    members: { type: [memberSchema], default: [] },
    status: {
      type: String,
      enum: ['registered', 'submitted', 'shortlisted', 'finalist', 'winner', 'rejected'],
      default: 'registered'
    },
    awardTitle: { type: String, default: '', trim: true },
    adminNotes: { type: String, default: '', trim: true }
  },
  { timestamps: true }
);

const Team = mongoose.model('Team', teamSchema);
export default Team;
