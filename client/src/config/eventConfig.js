export const DOMAINS = [
  {
    id: 'healthcare',
    num: '01',
    name: 'Healthcare',
    imageFile: 'domain-healthcare.jpg',
    focus: 'Autonomous clinical triage workflows, care-coordination agents, diagnostic pre-screening pipelines, and patient follow-up orchestration.',
    exampleWorkflow: 'Observe symptom logs -> Query medical reference tools -> Flag urgency & schedule clinician review.'
  },
  {
    id: 'education',
    num: '02',
    name: 'Education',
    imageFile: 'domain-education.jpg',
    focus: 'Adaptive tutoring agents, individualized curriculum planners, automated rubric reasoning, and research synthesis companions.',
    exampleWorkflow: 'Diagnose concept gaps -> Plan scaffolded exercises -> Adapt difficulty based on learner accuracy.'
  },
  {
    id: 'agriculture',
    num: '03',
    name: 'Agriculture',
    imageFile: 'domain-agriculture.jpg',
    focus: 'Soil & weather telemetry monitoring agents, crop anomaly response workflows, irrigation decision systems, and supply-chain dispatch.',
    exampleWorkflow: 'Ingest field signals -> Evaluate pest/moisture risk -> Trigger irrigation or advisory action.'
  },
  {
    id: 'finance',
    num: '04',
    name: 'Finance',
    imageFile: 'domain-finance.jpg',
    focus: 'Risk-monitoring agents, compliance audit workflows, anomaly detection reasoning loops, and multi-step financial reconciliation.',
    exampleWorkflow: 'Monitor ledger streams -> Cross-check compliance policy -> Escalate verified anomalies with audit trail.'
  },
  {
    id: 'smart-cities',
    num: '05',
    name: 'Smart Cities',
    imageFile: 'domain-smartcities.jpg',
    focus: 'Urban mobility coordination agents, public utility maintenance routing, emergency dispatch reasoning, and civic infrastructure triage.',
    exampleWorkflow: 'Detect grid congestion -> Simulate rerouting options -> Dispatch signal timing adjustments.'
  },
  {
    id: 'environment',
    num: '06',
    name: 'Environment',
    imageFile: 'domain-environment.jpg',
    focus: 'Emissions & watershed monitoring agents, disaster readiness planning workflows, circular resource allocation, and conservation intelligence.',
    exampleWorkflow: 'Track sensor feeds -> Predict threshold breaches -> Coordinate localized mitigation alerts.'
  }
];

export const COMPARISON_ROWS = [
  { app: 'Responds to a prompt', agent: 'Works toward a goal', stage: 'goal' },
  { app: 'Generates output', agent: 'Plans and executes tasks', stage: 'plan' },
  { app: 'Limited interaction', agent: 'Can interact with tools', stage: 'act' },
  { app: 'Human directs each step', agent: 'Can make decisions', stage: 'reason' }
];

export const ROUND1_STEPS = [
  {
    num: '01',
    title: 'Register Your Team',
    desc: 'Create a team account in the AGENTATHON portal and receive your unique team identifier.'
  },
  {
    num: '02',
    title: 'Design Your Agent',
    desc: 'Specify the autonomous goal, reasoning cycle, tool interfaces, and real-world decision boundary.'
  },
  {
    num: '03',
    title: 'Submit Round 1 Proposal',
    desc: 'Save drafts anytime and submit your architecture overview, proposal deck, and repository or demo links.'
  },
  {
    num: '04',
    title: 'Online Evaluation & Shortlist',
    desc: 'Evaluated around 15 January 2027 across agent reasoning, autonomy, and practical utility.'
  }
];

export const FAQ_ITEMS = [
  {
    q: 'What makes an AI Agent different from a standard AI wrapper or chatbot?',
    a: 'A conventional AI app waits for a user prompt and generates a single response. An AI Agent starts from an objective, reasons about context, plans multi-step sub-tasks, invokes external tools or APIs, and makes autonomous decisions toward a real-world outcome.'
  },
  {
    q: 'When are Round 1 and the Final Hackathon scheduled?',
    a: 'AGENTATHON follows a two-phase format: Round 1 Online Evaluation takes place around 15 January 2027, and the one-day Final Offline Hackathon is tentatively scheduled between 26 and 28 January 2027.'
  },
  {
    q: 'What are the team size, eligibility rules, and registration fee?',
    a: 'Exact eligibility rules, team size limits, registration fee, and venue details are currently marked as Awaiting Confirmation in our live Event Settings and will be published here once confirmed by the organizing committee.'
  },
  {
    q: 'Do we need a finished production agent for Round 1?',
    a: 'Round 1 ("The Proposal") evaluates your architectural design, reasoning workflow, tool interactions, and early prototype or proof-of-concept links. Shortlisted teams build and demonstrate the live working agent during the offline finale.'
  },
  {
    q: 'How are submissions evaluated across the two rubrics?',
    a: 'Teams are assessed on AI Agent Performance (Reasoning, Decision-making, Autonomy) alongside Human Evaluation (Innovation, Creativity, Practical Usefulness). Exact rubric percentage weightages are awaiting final confirmation.'
  },
  {
    q: 'Where will shortlisted teams and final results appear?',
    a: 'Both the official Round 1 Shortlist and Final Results are published directly on the dedicated Shortlist and Results portal pages as soon as the organizing team toggles publication live.'
  }
];

export const DEFAULT_SETTINGS = {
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
