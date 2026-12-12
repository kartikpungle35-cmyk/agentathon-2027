import mongoose from 'mongoose';

const evaluationSchema = new mongoose.Schema(
  {
    reasoningScore: { type: Number, min: 0, max: 10, default: null },
    decisionScore: { type: Number, min: 0, max: 10, default: null },
    autonomyScore: { type: Number, min: 0, max: 10, default: null },
    innovationScore: { type: Number, min: 0, max: 10, default: null },
    creativityScore: { type: Number, min: 0, max: 10, default: null },
    usefulnessScore: { type: Number, min: 0, max: 10, default: null },
    feedback: { type: String, default: '', trim: true },
    reviewedAt: { type: Date, default: null },
    reviewedBy: { type: String, default: '' }
  },
  { _id: false }
);

const submissionSchema = new mongoose.Schema(
  {
    teamId: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true, unique: true },
    round: { type: String, enum: ['round1'], default: 'round1' },
    agentName: { type: String, default: '', trim: true },
    domain: { type: String, default: '', trim: true },
    problemStatement: { type: String, default: '', trim: true },
    architectureOverview: { type: String, default: '', trim: true },
    reasoningWorkflow: { type: String, default: '', trim: true },
    toolsAndStack: { type: String, default: '', trim: true },
    proposalUrl: { type: String, default: '', trim: true },
    repoUrl: { type: String, default: '', trim: true },
    demoVideoUrl: { type: String, default: '', trim: true },
    status: {
      type: String,
      enum: ['draft', 'submitted', 'under_review', 'evaluated'],
      default: 'draft'
    },
    submittedAt: { type: Date, default: null },
    evaluation: { type: evaluationSchema, default: () => ({}) }
  },
  { timestamps: true }
);

const Submission = mongoose.model('Submission', submissionSchema);
export default Submission;
