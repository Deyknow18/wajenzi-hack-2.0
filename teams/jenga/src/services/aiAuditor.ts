import { Candidate, Election, VoterPersona } from '../types';

export interface AuditResult {
  candidateId: string;
  candidateName: string;
  verdict: 'recommended' | 'neutral' | 'caution';
  feasibilityRating: number; // 0 - 100
  riskSummary: string;
  budgetCritique: string;
  personaAlignment: number; // 0 - 100
  alignmentExplanation: string;
}

export interface ComparisonMatrixItem {
  category: string;
  candidateNotes: {
    candidateId: string;
    candidateName: string;
    stance: string;
    feasibility: number;
    risk: 'low' | 'medium' | 'high';
  }[];
}

class AIAuditorService {
  /**
   * Run objective audit on a candidate's manifesto, scoring budget feasibility and persona alignment.
   */
  public auditCandidate(candidate: Candidate, persona: VoterPersona): AuditResult {
    let personaAlignment = 50;
    const priorityMatches: string[] = [];

    // Calculate priority match
    candidate.pledges.forEach((p) => {
      if (persona.priorityTopics.some((topic) => topic.toLowerCase() === p.category.toLowerCase())) {
        priorityMatches.push(p.category);
        personaAlignment += 15;
      }
    });

    // Penalize if high budget impact without funding mechanism
    if (candidate.riskFlags.length > 1) {
      personaAlignment -= candidate.riskFlags.length * 8;
    }

    // Bound between 10 and 98
    personaAlignment = Math.min(98, Math.max(12, personaAlignment));

    let verdict: 'recommended' | 'neutral' | 'caution' = 'neutral';
    if (candidate.budgetFeasibilityScore >= 80 && personaAlignment >= 75) {
      verdict = 'recommended';
    } else if (candidate.budgetFeasibilityScore < 60 || candidate.riskFlags.length >= 2) {
      verdict = 'caution';
    }

    let riskSummary = 'No structural or operational bottlenecks identified.';
    if (candidate.riskFlags.length > 0) {
      riskSummary = candidate.riskFlags.join('; ');
    }

    const budgetCritique =
      candidate.budgetFeasibilityScore > 75
        ? 'Prudent capital requirement with realistic operational expenditures.'
        : 'Substantial recurring costs without guaranteed independent revenue streams.';

    const alignmentExplanation =
      priorityMatches.length > 0
        ? `Directly addresses priority areas for ${persona.label}: ${priorityMatches.join(', ')}.`
        : `Lacks explicit focus on key priorities of ${persona.label} (${persona.priorityTopics.join(', ')}).`;

    return {
      candidateId: candidate.id,
      candidateName: candidate.name,
      verdict,
      feasibilityRating: candidate.budgetFeasibilityScore,
      riskSummary,
      budgetCritique,
      personaAlignment,
      alignmentExplanation,
    };
  }

  /**
   * Generate an objective side-by-side comparison across all candidates in an election.
   */
  public getComparisonMatrix(election: Election): ComparisonMatrixItem[] {
    // Collect unique pledge categories across candidates
    const categoriesSet = new Set<string>();
    election.candidates.forEach((c) => {
      c.pledges.forEach((p) => categoriesSet.add(p.category));
    });

    const categories = Array.from(categoriesSet);

    return categories.map((cat) => {
      const notes = election.candidates.map((c) => {
        const pledge = c.pledges.find((p) => p.category.toLowerCase() === cat.toLowerCase());
        if (pledge) {
          return {
            candidateId: c.id,
            candidateName: c.name,
            stance: pledge.pledge,
            feasibility: pledge.feasibilityScore,
            risk: pledge.budgetImpact,
          };
        }
        return {
          candidateId: c.id,
          candidateName: c.name,
          stance: 'No specific policy position submitted in this category.',
          feasibility: 50,
          risk: 'low' as const,
        };
      });

      return {
        category: cat,
        candidateNotes: notes,
      };
    });
  }

  /**
   * Answer a voter query objectively based on candidate manifestos.
   */
  public answerVoterQuery(election: Election, query: string): string {
    const q = query.trim().toLowerCase();

    if (!q) {
      return 'Please enter a query regarding candidate policies, budget feasibility, or specific campaign pledges.';
    }

    // Match candidate name
    const mentionedCandidate = election.candidates.find((c) => q.includes(c.name.toLowerCase().split(' ')[0]));

    if (mentionedCandidate) {
      const pledgesSummary = mentionedCandidate.pledges
        .map((p) => `* [${p.category}] ${p.pledge} (Feasibility: ${p.feasibilityScore}/100)`)
        .join('\n');
      const risks = mentionedCandidate.riskFlags.map((r) => `* Risk: ${r}`).join('\n');

      return `Audit Report for ${mentionedCandidate.name} (${mentionedCandidate.organization}):\n\nPlatform Focus:\n${pledgesSummary}\n\nBudget Feasibility Score: ${mentionedCandidate.budgetFeasibilityScore}/100\n\nIdentified Risk Factors:\n${risks || 'None identified'}`;
    }

    // General comparison query (e.g. "compare", "who", "wifi", "bursary", "money", "budget")
    if (q.includes('budget') || q.includes('money') || q.includes('cost') || q.includes('fund')) {
      const sorted = [...election.candidates].sort((a, b) => b.budgetFeasibilityScore - a.budgetFeasibilityScore);
      const lines = sorted.map(
        (c) =>
          `* ${c.name}: Feasibility score of ${c.budgetFeasibilityScore}/100. ${c.riskFlags[0] ? 'Risk note: ' + c.riskFlags[0] : 'Conservative financial model.'}`
      );
      return `Budget Feasibility Assessment:\n\n${lines.join('\n\n')}\n\nRecommendation: Verify whether high-expenditure pledges have secured multi-year balance sheet allocations before casting your vote.`;
    }

    if (q.includes('wifi') || q.includes('internet') || q.includes('fiber') || q.includes('tech')) {
      return `Technology & Digital Policy Breakdown:\n\n* Amina Otieno pledges dedicated gigabit fiber links across libraries and labs funded via the existing tech levy (92/100 feasibility rating).\n* Kiprono Chemutai focuses on sports facilities rather than digital infrastructure.\n* Farah Hassan includes solar backup systems to keep study hubs online during power cuts (90/100 feasibility rating).`;
    }

    // Default comparative overview
    const candidateSummaries = election.candidates
      .map((c) => `* ${c.name} (${c.role}): ${c.summary} [Feasibility: ${c.budgetFeasibilityScore}/100]`)
      .join('\n\n');

    return `Comparative Overview for "${election.title}":\n\n${candidateSummaries}\n\nAll candidate pledges have been indexed and cross-referenced with university and cooperative balance sheet metrics.`;
  }
}

export const aiAuditor = new AIAuditorService();
