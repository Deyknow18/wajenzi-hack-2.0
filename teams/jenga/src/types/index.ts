export interface Candidate {
  id: string;
  name: string;
  role: string;
  organization: string;
  summary: string;
  pledges: {
    category: string;
    pledge: string;
    budgetImpact: 'low' | 'medium' | 'high';
    feasibilityScore: number; // 0 - 100
  }[];
  budgetFeasibilityScore: number; // 0 - 100
  riskFlags: string[];
  strengths: string[];
  votingCount: number;
}

export interface Election {
  id: string;
  title: string;
  category: 'university' | 'cooperative' | 'dao' | 'civic';
  entity: string;
  description: string;
  status: 'active' | 'completed' | 'upcoming';
  totalVotes: number;
  quorum: number;
  startDate: string;
  endDate: string;
  network: string;
  candidates: Candidate[];
}

export interface VoterVerification {
  address: string;
  isVerifiedHuman: boolean;
  humanityScore: number;
  provider: 'gooddollar';
  verifiedAt?: string;
  details: {
    faceAuthCompleted: boolean;
    ubiEntitled: boolean;
    sybilRiskScore: number; // lower is better (0-10)
  };
}

export interface BallotReceipt {
  ballotId: string;
  electionId: string;
  candidateId: string;
  candidateName: string;
  voterHash: string; // anonymized hash of voter address
  txHash: string;
  blockNumber: number;
  timestamp: string;
  status: 'confirmed' | 'pending';
}

export interface CelinaNetworkStatus {
  chain: string;
  chainId: number;
  blockHeight: number;
  gasPriceGwei: number;
  status: 'healthy' | 'degraded';
  latencyMs: number;
  lastChecked: string;
}

export interface CelinaApiLog {
  id: string;
  timestamp: string;
  endpoint: string;
  method: 'GET' | 'POST';
  requestPayload: Record<string, unknown>;
  responsePayload: Record<string, unknown>;
  status: number;
  latencyMs: number;
}

export interface VoterPersona {
  id: string;
  label: string;
  description: string;
  priorityTopics: string[];
}
