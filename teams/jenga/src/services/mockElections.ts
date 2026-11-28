import { Election, VoterPersona } from '../types';

export const INITIAL_ELECTIONS: Election[] = [
  {
    id: 'uon-guild-2026',
    title: 'University Student Guild Presidential Election',
    category: 'university',
    entity: 'Nairobi University Student Association',
    description: 'Annual election for the Student Executive Council representing 45,000 undergraduate and postgraduate students.',
    status: 'active',
    totalVotes: 1420,
    quorum: 2500,
    startDate: '2026-11-20T08:00:00Z',
    endDate: '2026-12-05T18:00:00Z',
    network: 'Celo Mainnet',
    candidates: [
      {
        id: 'cand-amina',
        name: 'Amina Otieno',
        role: 'Faculty of Engineering Representative',
        organization: 'Reform & Tech Guild',
        summary: 'Focused on digital infrastructure, open tech lab bursaries, and campus-wide high-speed fiber connectivity.',
        budgetFeasibilityScore: 88,
        votingCount: 684,
        pledges: [
          {
            category: 'Infrastructure',
            pledge: 'Upgrade campus science and library Wi-Fi with dedicated gigabit fiber links funded by university tech levy.',
            budgetImpact: 'medium',
            feasibilityScore: 92,
          },
          {
            category: 'Welfare',
            pledge: 'Establish a decentralized micro-bursary pool in cUSD for students facing sudden tuition shortfalls.',
            budgetImpact: 'medium',
            feasibilityScore: 85,
          },
          {
            category: 'Governance',
            pledge: 'Publish real-time financial audits of student union spending on public ledger monthly.',
            budgetImpact: 'low',
            feasibilityScore: 95,
          },
        ],
        strengths: [
          'Direct alignment with digital student needs',
          'Detailed costing breakdown for fiber connectivity',
          'Demonstrated track record running open lab spaces',
        ],
        riskFlags: [
          'Requires formal MOU with University Administration for network installations',
        ],
      },
      {
        id: 'cand-kiprono',
        name: 'Kiprono Chemutai',
        role: 'School of Business Delegate',
        organization: 'Campus First Coalition',
        summary: 'Proposing commercial cafeteria meal subsidies and major multi-purpose indoor athletic facility construction.',
        budgetFeasibilityScore: 48,
        votingCount: 412,
        pledges: [
          {
            category: 'Welfare',
            pledge: 'Subsidize meal tickets across all commercial food vendors on campus by 50%.',
            budgetImpact: 'high',
            feasibilityScore: 35,
          },
          {
            category: 'Sports',
            pledge: 'Break ground on a 5,000-seat multi-sports indoor pavilion using commercial sponsorships.',
            budgetImpact: 'high',
            feasibilityScore: 40,
          },
          {
            category: 'Academics',
            pledge: 'Free printed course packs for all first-year undergraduates.',
            budgetImpact: 'high',
            feasibilityScore: 60,
          },
        ],
        strengths: [
          'High popular appeal for student sports and food pricing',
          'Strong corporate alumni outreach network',
        ],
        riskFlags: [
          'Severe budget deficit risk: student levy cannot cover 50% food subsidies',
          'No secured sponsor commitments for indoor pavilion capital expenditure',
          'High recurring operational expenditure without new revenue model',
        ],
      },
      {
        id: 'cand-farah',
        name: 'Farah Hassan',
        role: 'Public Health Department Lead',
        organization: 'Care & Sustainability Alliance',
        summary: 'Advocating 24/7 solar-powered study hubs, campus health clinics, and zero-cost menstrual hygiene products.',
        budgetFeasibilityScore: 91,
        votingCount: 324,
        pledges: [
          {
            category: 'Health',
            pledge: 'Install free sanitary dispenser kiosks in all academic restrooms, restocked bi-weekly.',
            budgetImpact: 'low',
            feasibilityScore: 96,
          },
          {
            category: 'Infrastructure',
            pledge: 'Deploy solar backup inverters to guarantee zero study interruptions during municipal power cuts.',
            budgetImpact: 'medium',
            feasibilityScore: 90,
          },
          {
            category: 'Academics',
            pledge: 'Extend library reading halls to 24/7 operation with certified student security staff.',
            budgetImpact: 'low',
            feasibilityScore: 89,
          },
        ],
        strengths: [
          'Immediate tangible welfare benefits for female and commuter students',
          'Practical solar retrofit solving frequent local blackout disruptions',
          'Conservative, realistic budget projections',
        ],
        riskFlags: [
          'Night shifts require university security staff negotiation and clearance',
        ],
      },
    ],
  },
  {
    id: 'wajenzi-sacco-2026',
    title: 'Wajenzi Cooperative (SACCO) Board Election',
    category: 'cooperative',
    entity: 'Wajenzi Agricultural Credit Society',
    description: 'Electing supervisory board members to oversee loan issuance, treasury allocation, and reserve fund stability.',
    status: 'active',
    totalVotes: 890,
    quorum: 1200,
    startDate: '2026-11-22T09:00:00Z',
    endDate: '2026-12-10T17:00:00Z',
    network: 'Celo Mainnet',
    candidates: [
      {
        id: 'cand-kwame',
        name: 'Kwame Mensah',
        role: 'Agricultural Credit Officer',
        organization: 'Prudent Farmers Union',
        summary: 'Focused on low-interest agritech equipment loans and maintaining 35% liquid treasury reserves in cUSD/cKES.',
        budgetFeasibilityScore: 94,
        votingCount: 540,
        pledges: [
          {
            category: 'Credit Policy',
            pledge: 'Cap micro-loan interest rates at 7% per annum for certified smallholder irrigation projects.',
            budgetImpact: 'medium',
            feasibilityScore: 92,
          },
          {
            category: 'Treasury',
            pledge: 'Hold 35% of SACCO liquid reserves in Celo Mento stablecoins to hedge local fiat inflation.',
            budgetImpact: 'low',
            feasibilityScore: 96,
          },
        ],
        strengths: [
          'Solid actuarial background in rural credit',
          'Transparent reserve hedging policy',
        ],
        riskFlags: [
          'Conservative policy limits rapid capital expansion',
        ],
      },
      {
        id: 'cand-zainab',
        name: 'Zainab Nsubuga',
        role: 'Commercial Property Analyst',
        organization: 'Growth & Expansion Ticket',
        summary: 'Advocating aggressive capital deployment into peri-urban commercial real estate and leveraged yield farming.',
        budgetFeasibilityScore: 52,
        votingCount: 350,
        pledges: [
          {
            category: 'Investments',
            pledge: 'Acquire 4 commercial retail plots in outskirts using 60% borrowed leverage.',
            budgetImpact: 'high',
            feasibilityScore: 45,
          },
          {
            category: 'Dividends',
            pledge: 'Promise guaranteed 18% annual return payout to all members.',
            budgetImpact: 'high',
            feasibilityScore: 40,
          },
        ],
        strengths: [
          'High growth vision for cooperative assets',
        ],
        riskFlags: [
          'Unrealistic guaranteed dividend rate violates cooperative safety margins',
          'High leverage introduces liquidity insolvency risk during property downturns',
        ],
      },
    ],
  },
  {
    id: 'open-africa-grant-2026',
    title: 'Pan-African Open Source Public Goods Grant',
    category: 'dao',
    entity: 'African Builder Foundation',
    description: 'Quadratic community voting to allocate 100,000 cUSD in development grants across grassroots open-source projects.',
    status: 'active',
    totalVotes: 2150,
    quorum: 1500,
    startDate: '2026-11-15T00:00:00Z',
    endDate: '2026-12-01T23:59:59Z',
    network: 'Celo Mainnet',
    candidates: [
      {
        id: 'proj-mesh',
        name: 'MeshAfrica: Offline Rural Classroom Relays',
        role: 'Hardware & Firmware Core Team',
        organization: 'Kigali Hardware Lab',
        summary: 'Solar-powered Wi-Fi mesh routers enabling offline Wikipedia, Khan Academy, and curriculum downloads for rural schools.',
        budgetFeasibilityScore: 93,
        votingCount: 980,
        pledges: [
          {
            category: 'Deliverables',
            pledge: 'Manufacture and deploy 200 open-hardware mesh relay units across 35 off-grid schools.',
            budgetImpact: 'medium',
            feasibilityScore: 95,
          },
        ],
        strengths: [
          'Zero recurrent cellular data costs for remote communities',
          'Fully open-source Gerber hardware schematics and C firmware',
        ],
        riskFlags: [
          'Import logistics and customs delays for microcontroller chipsets',
        ],
      },
      {
        id: 'proj-voice',
        name: 'LughaHealth: Swahili & Yoruba Clinical Voice AI',
        role: 'NLP Research Collective',
        organization: 'East Africa Health Data Initiative',
        summary: 'Open-weights localized speech-to-text models assisting rural community health nurses with patient intake.',
        budgetFeasibilityScore: 89,
        votingCount: 740,
        pledges: [
          {
            category: 'Deliverables',
            pledge: 'Release 500 hours of validated medical voice datasets and an on-device Whisper fine-tune model.',
            budgetImpact: 'medium',
            feasibilityScore: 90,
          },
        ],
        strengths: [
          'Solves healthcare literacy barrier in local languages',
          'Works fully offline on $80 Android handsets',
        ],
        riskFlags: [
          'Requires clinical ethics board approval for medical terminology validation',
        ],
      },
      {
        id: 'proj-irrigation',
        name: 'KilimoIoT: Solar Drip Controller',
        role: 'AgriTech Builders',
        organization: 'Eldoret IoT Collective',
        summary: 'ESP32 soil moisture sensor and automated solar pump valve controller for smallholder vegetable plots.',
        budgetFeasibilityScore: 85,
        votingCount: 430,
        pledges: [
          {
            category: 'Deliverables',
            pledge: 'Open-source bill of materials and install 50 demonstration pilot kits with local cooperative farmers.',
            budgetImpact: 'low',
            feasibilityScore: 88,
          },
        ],
        strengths: [
          'Demonstrated 40% water reduction in dry season tests',
        ],
        riskFlags: [
          'Sensor corrosion in high-salinity boreholes requires robust potting material',
        ],
      },
    ],
  },
];

export const VOTER_PERSONAS: VoterPersona[] = [
  {
    id: 'pragmatic-builder',
    label: 'Pragmatic Builder',
    description: 'Prioritizes feasible infrastructure, open source deliverables, and verified delivery capabilities.',
    priorityTopics: ['Infrastructure', 'Deliverables', 'Academics'],
  },
  {
    id: 'fiscal-guardian',
    label: 'Fiscal Guardian',
    description: 'Scrutinizes budget deficits, opposes unrealistic subsidies, and demands reserve safety.',
    priorityTopics: ['Treasury', 'Credit Policy', 'Governance'],
  },
  {
    id: 'student-welfare',
    label: 'Welfare & Equity',
    description: 'Focuses on basic student needs, health access, hygiene, and emergency financial support.',
    priorityTopics: ['Welfare', 'Health', 'Infrastructure'],
  },
];
