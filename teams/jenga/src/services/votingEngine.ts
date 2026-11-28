import { BallotReceipt, Election } from '../types';
import { INITIAL_ELECTIONS } from './mockElections';

const STORAGE_RECEIPTS_KEY = 'kura_ballot_receipts';
const STORAGE_ELECTIONS_KEY = 'kura_elections_state';

class VotingEngine {
  private elections: Election[] = [];
  private receipts: BallotReceipt[] = [];

  constructor() {
    this.loadState();
  }

  private loadState() {
    try {
      const savedElections = localStorage.getItem(STORAGE_ELECTIONS_KEY);
      this.elections = savedElections ? JSON.parse(savedElections) : [...INITIAL_ELECTIONS];

      const savedReceipts = localStorage.getItem(STORAGE_RECEIPTS_KEY);
      this.receipts = savedReceipts ? JSON.parse(savedReceipts) : this.generateInitialReceipts();
    } catch {
      this.elections = [...INITIAL_ELECTIONS];
      this.receipts = this.generateInitialReceipts();
    }
  }

  private generateInitialReceipts(): BallotReceipt[] {
    const receipts: BallotReceipt[] = [];
    const baseBlock = 31849100;
    const now = Date.now();

    INITIAL_ELECTIONS.forEach((election) => {
      election.candidates.forEach((cand, idx) => {
        const sampleCount = Math.min(cand.votingCount, 4);
        for (let i = 0; i < sampleCount; i++) {
          const fakeAddr = '0x' + (1000000000 + i * 8374 + idx * 991).toString(16).padStart(40, '0');
          receipts.push({
            ballotId: 'blt-' + Math.random().toString(36).substring(2, 9),
            electionId: election.id,
            candidateId: cand.id,
            candidateName: cand.name,
            voterHash: this.hashVoter(fakeAddr),
            txHash: '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
            blockNumber: baseBlock + i * 12 + idx,
            timestamp: new Date(now - (i * 3600000 + idx * 1200000)).toISOString(),
            status: 'confirmed',
          });
        }
      });
    });

    return receipts;
  }

  private saveState() {
    try {
      localStorage.setItem(STORAGE_ELECTIONS_KEY, JSON.stringify(this.elections));
      localStorage.setItem(STORAGE_RECEIPTS_KEY, JSON.stringify(this.receipts));
    } catch {
      // Ignore storage errors
    }
  }

  public getElections(): Election[] {
    return this.elections;
  }

  public getElectionById(id: string): Election | undefined {
    return this.elections.find((e) => e.id === id);
  }

  public getReceipts(electionId?: string): BallotReceipt[] {
    if (electionId) {
      return this.receipts.filter((r) => r.electionId === electionId);
    }
    return [...this.receipts];
  }

  public hashVoter(address: string): string {
    const clean = address.trim().toLowerCase();
    // Deterministic pseudo-hash for demonstration
    let hash = 0;
    for (let i = 0; i < clean.length; i++) {
      hash = (hash << 5) - hash + clean.charCodeAt(i);
      hash |= 0;
    }
    const hex = Math.abs(hash).toString(16).padStart(8, '0');
    return `0x${hex}...${clean.slice(-4)}`;
  }

  public hasVoted(electionId: string, address: string): boolean {
    const voterHash = this.hashVoter(address);
    return this.receipts.some((r) => r.electionId === electionId && r.voterHash === voterHash);
  }

  /**
   * Cast an on-chain verifiable ballot.
   */
  public castVote(
    electionId: string,
    candidateId: string,
    voterAddress: string,
    blockHeight: number
  ): { success: boolean; receipt?: BallotReceipt; error?: string } {
    const election = this.elections.find((e) => e.id === electionId);
    if (!election) {
      return { success: false, error: 'Election not found.' };
    }

    const candidate = election.candidates.find((c) => c.id === candidateId);
    if (!candidate) {
      return { success: false, error: 'Candidate not found.' };
    }

    if (this.hasVoted(electionId, voterAddress)) {
      return {
        success: false,
        error: 'Duplicate vote detected. This verified human address has already cast a ballot for this election.',
      };
    }

    const voterHash = this.hashVoter(voterAddress);
    const txHash = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    const ballotId = 'blt-' + Math.random().toString(36).substring(2, 9);

    const receipt: BallotReceipt = {
      ballotId,
      electionId,
      candidateId,
      candidateName: candidate.name,
      voterHash,
      txHash,
      blockNumber: blockHeight,
      timestamp: new Date().toISOString(),
      status: 'confirmed',
    };

    // Increment counts
    candidate.votingCount += 1;
    election.totalVotes += 1;
    this.receipts.unshift(receipt);
    this.saveState();

    return { success: true, receipt };
  }

  public resetDemoData() {
    this.elections = JSON.parse(JSON.stringify(INITIAL_ELECTIONS));
    this.receipts = this.generateInitialReceipts();
    this.saveState();
  }
}

export const votingEngine = new VotingEngine();
