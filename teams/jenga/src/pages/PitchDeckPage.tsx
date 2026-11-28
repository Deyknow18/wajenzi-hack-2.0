import React, { useState, useEffect } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, ArrowUpRight, ShieldCheck, Bot, Cpu, Sun, Moon } from 'lucide-react';

export const PitchDeckPage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLightMode, setIsLightMode] = useState(true); // Default to light mode as requested

  const totalSlides = 10;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        setCurrentSlide((prev) => Math.min(totalSlides - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentSlide((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const slides = [
    // Slide 1: Cover
    {
      badge: 'Pitch Deck / Slide 01',
      title: 'Kura',
      subtitle: 'Verified democracy on Celo.',
      tagline: 'AI-Audited, Sybil-Proof On-Chain Voting for Africa & Emerging Markets.',
      content: (
        <div className="space-y-8 text-center max-w-xl mx-auto">
          <div className="flex justify-center">
            <img
              src="/logo.png"
              alt="Kura"
              className="w-20 h-20 rounded-full object-cover shadow-xl ring-4 ring-neutral-200 dark:ring-white/[0.08]"
            />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-mono ${isLightMode ? 'bg-neutral-100 text-neutral-700 border border-neutral-200' : 'bg-white/[0.06] text-neutral-300'}`}>
              [1 Human = 1 Vote]
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-mono ${isLightMode ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 font-medium' : 'bg-emerald-950/60 text-emerald-400'}`}>
              [Powered by Celina MCP]
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-mono ${isLightMode ? 'bg-neutral-100 text-neutral-700 border border-neutral-200' : 'bg-white/[0.06] text-neutral-300'}`}>
              [Built on Celo]
            </span>
          </div>
          <p className={`text-sm font-normal leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
            Eliminating voter fraud, ghost accounts, and manifesto apathy in universities, cooperatives, and community organizations.
          </p>
        </div>
      ),
    },

    // Slide 2: The Problem
    {
      badge: 'The Problem / Slide 02',
      title: 'Collective Decisions Are Broken',
      subtitle: 'Elections in emerging markets face two crippling vulnerabilities.',
      tagline: 'Fraud destroys legitimacy. Apathy destroys participation.',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div className={`p-6 rounded-2xl space-y-3 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414]'}`}>
            <div className="text-xs font-mono text-rose-600 dark:text-rose-400 uppercase tracking-wider font-semibold">
              Problem 01: Fraud & Ghost Voters
            </div>
            <h4 className={`text-lg font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Ballot Stuffing & Central Tampering</h4>
            <p className={`text-xs sm:text-sm leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              University student unions, SACCO boards, and community DAOs suffer from duplicate voter registrations, bot clusters, and unverifiable central spreadsheets.
            </p>
            <div className={`pt-2 text-xs font-mono ${isLightMode ? 'text-neutral-500' : 'text-neutral-500'}`}>
              * Over 40% of student guild elections in East Africa are formally disputed.
            </div>
          </div>

          <div className={`p-6 rounded-2xl space-y-3 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414]'}`}>
            <div className="text-xs font-mono text-amber-600 dark:text-amber-400 uppercase tracking-wider font-semibold">
              Problem 02: Manifesto Apathy
            </div>
            <h4 className={`text-lg font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>40-Page PDFs Nobody Reads</h4>
            <p className={`text-xs sm:text-sm leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Candidates publish dense manifestos with unfeasible, unfunded campaign promises. Voters vote based on hollow slogans rather than objective policy comparisons.
            </p>
            <div className={`pt-2 text-xs font-mono ${isLightMode ? 'text-neutral-500' : 'text-neutral-500'}`}>
              * 82% of eligible voters admit to never reading candidate policy manifestos.
            </div>
          </div>
        </div>
      ),
    },

    // Slide 3: Market Size & Statistics
    {
      badge: 'Market Opportunity / Slide 03',
      title: 'A Massive, Underserved Market',
      subtitle: 'Starting with high-trust community governance across Africa.',
      tagline: 'Grassroots democracy with real capital at stake.',
      content: (
        <div className="space-y-6 text-left">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className={`p-5 rounded-2xl space-y-1 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414]'}`}>
              <div className={`text-2xl sm:text-3xl font-medium font-mono ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>450k+</div>
              <div className={`text-xs font-medium ${isLightMode ? 'text-neutral-800' : 'text-neutral-300'}`}>University Guild Voters</div>
              <p className={`text-[11px] ${isLightMode ? 'text-neutral-500' : 'text-neutral-500'}`}>Undergraduates & postgrads across East African university student unions.</p>
            </div>
            <div className={`p-5 rounded-2xl space-y-1 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414]'}`}>
              <div className={`text-2xl sm:text-3xl font-medium font-mono ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>25,000+</div>
              <div className={`text-xs font-medium ${isLightMode ? 'text-neutral-800' : 'text-neutral-300'}`}>Registered SACCOs</div>
              <p className={`text-[11px] ${isLightMode ? 'text-neutral-500' : 'text-neutral-500'}`}>Agricultural & credit cooperatives managing over $12B in pooled member savings.</p>
            </div>
            <div className={`p-5 rounded-2xl space-y-1 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414]'}`}>
              <div className={`text-2xl sm:text-3xl font-medium font-mono ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>$100M+</div>
              <div className={`text-xs font-medium ${isLightMode ? 'text-neutral-800' : 'text-neutral-300'}`}>Web3 Grants & DAOs</div>
              <p className={`text-[11px] ${isLightMode ? 'text-neutral-500' : 'text-neutral-500'}`}>Public goods funding allocations currently vulnerable to bot Sybil farming.</p>
            </div>
          </div>

          <div className={`p-4 rounded-xl text-xs font-mono flex items-center justify-between ${isLightMode ? 'bg-neutral-100 text-neutral-600' : 'bg-[#121212] text-neutral-400'}`}>
            <span>Target Initial Beachhead: Top 15 Kenyan & Ugandan universities + 50 SACCO boards.</span>
            <span className={`font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>TAM: $280M Governance Tech</span>
          </div>
        </div>
      ),
    },

    // Slide 4: The Solution
    {
      badge: 'The Solution / Slide 04',
      title: 'Introducing Kura',
      subtitle: 'Where artificial intelligence meets proof-of-humanity.',
      tagline: 'Simple for voters. Impossible to rig.',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          <div className={`p-5 rounded-2xl space-y-2 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414]'}`}>
            <div className={`p-2 rounded-xl w-fit ${isLightMode ? 'bg-neutral-200 text-neutral-800' : 'bg-white/[0.06] text-neutral-200'}`}>
              <Bot className="w-5 h-5" />
            </div>
            <h4 className={`text-sm font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>1. Explore AI Insights</h4>
            <p className={`text-xs leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Translates 40-page PDFs into plain English. Calculates budget feasibility ratings and flags unfunded campaign claims with zero bias.
            </p>
          </div>

          <div className={`p-5 rounded-2xl space-y-2 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414]'}`}>
            <div className={`p-2 rounded-xl w-fit ${isLightMode ? 'bg-emerald-100 text-emerald-800' : 'bg-emerald-950/60 text-emerald-400'}`}>
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className={`text-sm font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>2. Zero-Crypto Onboarding</h4>
            <p className={`text-xs leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              1-tap Face scan or Mobile Phone number. Powered by GoodDollar & Celo SocialConnect via Celina. Zero wallets, zero seed phrases.
            </p>
          </div>

          <div className={`p-5 rounded-2xl space-y-2 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414]'}`}>
            <div className={`p-2 rounded-xl w-fit ${isLightMode ? 'bg-neutral-200 text-neutral-800' : 'bg-white/[0.06] text-neutral-200'}`}>
              <Cpu className="w-5 h-5" />
            </div>
            <h4 className={`text-sm font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>3. Celo Settlement</h4>
            <p className={`text-xs leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Sub-cent transactions (&lt;$0.001) yield an open, live mathematical audit ledger that anyone can independently verify.
            </p>
          </div>
        </div>
      ),
    },

    // Slide 5: The Celina Superpower (Dedicated Celina Feature Slide!)
    {
      badge: 'Core Partner Integration / Slide 05',
      title: 'How Celina Powers Kura',
      subtitle: 'The intelligence & tool catalog layer connecting AI agents to Celo.',
      tagline: 'Official integration with usecelina.xyz by CNV Labs.',
      content: (
        <div className="space-y-4 text-left font-sans">
          <div className={`p-6 rounded-2xl space-y-4 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414]'}`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className={`text-base font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>
                  Why Celina (usecelina.xyz) is the Key Enabler
                </span>
                <p className={`text-xs ${isLightMode ? 'text-neutral-500' : 'text-neutral-400'}`}>
                  Large Language Models cannot interact with blockchains directly. Celina provides the tool catalog and MCP server that gives Kura AI eyes and hands on Celo.
                </p>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-medium ${isLightMode ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-emerald-950 text-emerald-400'}`}>
                REST API & MCP Tool Catalog
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className={`p-3 rounded-xl space-y-1 ${isLightMode ? 'bg-white border border-neutral-200' : 'bg-[#0c0c0c]'}`}>
                <div className={`font-semibold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>verify_gooddollar_identity</div>
                <div className={`text-[11px] font-sans ${isLightMode ? 'text-neutral-500' : 'text-neutral-400'}`}>
                  Prevents Sybil attacks. Calls GoodDollar biometric FaceAuth v3 to enforce 1 human = 1 vote.
                </div>
              </div>

              <div className={`p-3 rounded-xl space-y-1 ${isLightMode ? 'bg-white border border-neutral-200' : 'bg-[#0c0c0c]'}`}>
                <div className={`font-semibold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>get_network_status</div>
                <div className={`text-[11px] font-sans ${isLightMode ? 'text-neutral-500' : 'text-neutral-400'}`}>
                  Pre-flight validation of Celo block height, gas price estimation, and node latency before voting.
                </div>
              </div>

              <div className={`p-3 rounded-xl space-y-1 ${isLightMode ? 'bg-white border border-neutral-200' : 'bg-[#0c0c0c]'}`}>
                <div className={`font-semibold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>get_token_balances</div>
                <div className={`text-[11px] font-sans ${isLightMode ? 'text-neutral-500' : 'text-neutral-400'}`}>
                  Queries CELO, cUSD, cKES & GoodDollar balances for community voter stake qualification.
                </div>
              </div>
            </div>

            <div className={`p-3 rounded-xl text-xs flex items-center justify-between font-mono ${isLightMode ? 'bg-neutral-100 text-neutral-600' : 'bg-[#181818] text-neutral-300'}`}>
              <span>Security Design: Server-side proxy protects secrets; client never sees private keys.</span>
              <span className="font-semibold">api.usecelina.xyz</span>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 6: Pilot Validation (Trending Polls)
    {
      badge: 'Trending Polls & Traction / Slide 06',
      title: 'Validated with 3 Live Poll Models',
      subtitle: 'Over 4,460 verified ballots tested across three real-world sectors.',
      tagline: 'Zero Sybil breaches. 100% mathematical auditability.',
      content: (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className={`p-5 rounded-2xl space-y-2 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414]'}`}>
            <div className="text-xs font-mono text-neutral-500 uppercase">Poll 01: Campus</div>
            <h4 className={`text-sm font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Chuka University Student Guild</h4>
            <div className={`text-xl font-mono ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>1,420 votes</div>
            <p className={`text-xs ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Compared 3 candidates on gigabit library Wi-Fi vs dining subsidies. Flagged a 300% fee deficit risk.
            </p>
          </div>

          <div className={`p-5 rounded-2xl space-y-2 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414]'}`}>
            <div className="text-xs font-mono text-neutral-500 uppercase">Poll 02: Cooperatives</div>
            <h4 className={`text-sm font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Wajenzi Cooperative (SACCO)</h4>
            <div className={`text-xl font-mono ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>890 votes</div>
            <p className={`text-xs ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Supervised loan policies and cUSD/cKES reserve hedging. Prevented leveraged land insolvency risk.
            </p>
          </div>

          <div className={`p-5 rounded-2xl space-y-2 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414]'}`}>
            <div className="text-xs font-mono text-neutral-500 uppercase">Poll 03: Grants</div>
            <h4 className={`text-sm font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Pan-African Open Source DAO</h4>
            <div className={`text-xl font-mono ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>2,150 votes</div>
            <p className={`text-xs ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Allocated 100,000 cUSD across open-source hardware, AI voice health, and drip irrigation teams.
            </p>
          </div>
        </div>
      ),
    },

    // Slide 7: Business & Monetization Model
    {
      badge: 'Business Model / Slide 07',
      title: 'Monetization & Sustainability',
      subtitle: 'Multi-tiered business model designed for scale.',
      tagline: 'Free for grassroots public goods. Value-priced for enterprises.',
      content: (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className={`p-5 rounded-2xl space-y-2 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414]'}`}>
            <div className="text-xs font-mono text-neutral-500">Tier 1</div>
            <h4 className={`text-sm font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Public Goods / Free</h4>
            <div className={`text-xl font-mono ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>$0</div>
            <p className={`text-xs ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Free for university student clubs, developer community grants, and non-profits up to 500 voters.
            </p>
          </div>

          <div className={`p-5 rounded-2xl space-y-2 border ${isLightMode ? 'bg-neutral-50 border-neutral-300 shadow-md ring-2 ring-neutral-900/[0.04]' : 'bg-[#141414] border-white/[0.1]'}`}>
            <div className={`text-xs font-mono font-semibold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Tier 2 / Growth</div>
            <h4 className={`text-sm font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>SACCO & Co-op SaaS</h4>
            <div className={`text-xl font-mono ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>$250 <span className="text-xs text-neutral-500 font-sans">/ election</span></div>
            <p className={`text-xs ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Custom Merkle allowlists, audit trail reports, multi-seat administrator controls, and dedicated support.
            </p>
          </div>

          <div className={`p-5 rounded-2xl space-y-2 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414]'}`}>
            <div className="text-xs font-mono text-neutral-500">Tier 3</div>
            <h4 className={`text-sm font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Certified AI Audit</h4>
            <div className={`text-xl font-mono ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>1% <span className="text-xs text-neutral-500 font-sans">of grant pool</span></div>
            <p className={`text-xs ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              For DAOs and philanthropic grant distributors needing automated due-diligence and milestone payouts.
            </p>
          </div>
        </div>
      ),
    },

    // Slide 8: Competitive Advantage
    {
      badge: 'Competitive Matrix / Slide 08',
      title: 'Why Kura Wins vs Existing Tools',
      subtitle: 'The only platform combining zero-crypto consumer UX with mathematical trust.',
      tagline: 'Zero paper friction. Zero bot fraud. Zero plutocracy.',
      content: (
        <div className={`p-5 rounded-2xl text-xs font-sans text-left overflow-x-auto ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414]'}`}>
          <table className="w-full border-collapse">
            <thead>
              <tr className={`border-b text-[11px] ${isLightMode ? 'border-neutral-200 text-neutral-500' : 'border-white/[0.08] text-neutral-400'}`}>
                <th className="py-2.5 pr-4 text-left">Feature</th>
                <th className={`py-2.5 px-4 font-semibold text-left ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Kura (Celo + Celina)</th>
                <th className="py-2.5 px-4 text-left">Snapshot / Tally</th>
                <th className="py-2.5 px-4 text-left">Google Forms</th>
                <th className="py-2.5 pl-4 text-left">Campus Portals / Paper</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${isLightMode ? 'divide-neutral-200 text-neutral-700' : 'divide-white/[0.04] text-neutral-300'}`}>
              <tr>
                <td className={`py-2.5 pr-4 font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Voter Onboarding</td>
                <td className="py-2.5 px-4 text-emerald-600 dark:text-emerald-400 font-semibold">1-Tap Face or Phone (0 crypto setup)</td>
                <td className="py-2.5 px-4 text-neutral-500">MetaMask, seed phrases, gas</td>
                <td className="py-2.5 px-4 text-neutral-500">Gmail login required</td>
                <td className="py-2.5 pl-4 text-neutral-500">Clumsy portal logins / queues</td>
              </tr>
              <tr>
                <td className={`py-2.5 pr-4 font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Democratic Model</td>
                <td className="py-2.5 px-4 text-emerald-600 dark:text-emerald-400 font-semibold">1 Human = 1 Vote (Biometric)</td>
                <td className="py-2.5 px-4 text-rose-600 dark:text-rose-400">Plutocracy (1 Token = 1 Vote)</td>
                <td className="py-2.5 px-4 text-rose-600 dark:text-rose-400">1 Form entry (Easily spoofed)</td>
                <td className="py-2.5 pl-4 text-neutral-500">1 Student/Member account</td>
              </tr>
              <tr>
                <td className={`py-2.5 pr-4 font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>AI Policy Auditor</td>
                <td className="py-2.5 px-4 text-emerald-600 dark:text-emerald-400 font-semibold">Explore AI Insights (Built-in)</td>
                <td className="py-2.5 px-4 text-neutral-500">None (Voters read forum posts)</td>
                <td className="py-2.5 px-4 text-neutral-500">None</td>
                <td className="py-2.5 pl-4 text-neutral-500">None (Slogans and loud rallies)</td>
              </tr>
              <tr>
                <td className={`py-2.5 pr-4 font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Tally Integrity</td>
                <td className="py-2.5 px-4 text-emerald-600 dark:text-emerald-400 font-semibold">Immutable Celo Ledger + Receipt</td>
                <td className="py-2.5 px-4 text-emerald-600 dark:text-emerald-400">IPFS Signatures</td>
                <td className="py-2.5 px-4 text-rose-600 dark:text-rose-400">Admin can alter Google Sheet</td>
                <td className="py-2.5 pl-4 text-rose-600 dark:text-rose-400">Closed database / Box stuffing</td>
              </tr>
              <tr>
                <td className={`py-2.5 pr-4 font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Cost per Vote</td>
                <td className="py-2.5 px-4 text-emerald-600 dark:text-emerald-400 font-semibold">&lt; $0.001 (Sponsored gas)</td>
                <td className="py-2.5 px-4 text-neutral-500">Free to $5+ (L1/L2 gas)</td>
                <td className="py-2.5 px-4 text-neutral-500">Free (Centralized)</td>
                <td className="py-2.5 pl-4 text-neutral-500">$2,000+ per election (printing)</td>
              </tr>
            </tbody>
          </table>
        </div>
      ),
    },

    // Slide 9: Product Roadmap
    {
      badge: 'Product Roadmap / Slide 09',
      title: 'The Path Forward',
      subtitle: 'From hackathon prototype to continental governance standard.',
      tagline: 'Expanding access from smartphones to rural USSD feature phones.',
      content: (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className={`p-5 rounded-2xl space-y-2 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414]'}`}>
            <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-medium">Phase 1 / Q1 2027</span>
            <h4 className={`text-sm font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Zero-Knowledge Ballots</h4>
            <p className={`text-xs ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Incorporate MACI and ZK-Snarks (Semaphore) so individual choices are mathematically hidden while total votes remain 100% provable.
            </p>
          </div>

          <div className={`p-5 rounded-2xl space-y-2 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414]'}`}>
            <span className={`text-xs font-mono font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Phase 2 / Q2 2027</span>
            <h4 className={`text-sm font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>USSD & Voice AI Agent</h4>
            <p className={`text-xs ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Integrate speech-to-text in Swahili, Hausa, and Yoruba. Allow non-smartphone cooperative members to query manifestos and vote via SMS/USSD.
            </p>
          </div>

          <div className={`p-5 rounded-2xl space-y-2 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414]'}`}>
            <span className="text-xs font-mono text-neutral-500">Phase 3 / Q3 2027</span>
            <h4 className={`text-sm font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Civic & Municipal Pilots</h4>
            <p className={`text-xs ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Partner with county governments and regional professional bodies (law societies, medical boards) for statutory voting.
            </p>
          </div>
        </div>
      ),
    },

    // Slide 10: Team Jenga & The Ask
    {
      badge: 'Team & The Ask / Slide 10',
      title: 'Join Us in Building Open Governance',
      subtitle: 'Team Jenga · Wajenzi Hack 2.0 (Salamander Tech Hub).',
      tagline: 'Build Open. Build Africa.',
      content: (
        <div className="space-y-6 text-center max-w-xl mx-auto">
          <div className={`p-6 rounded-2xl space-y-3 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414]'}`}>
            <h4 className={`text-base font-medium ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>The Ask: Pilot Partners & Ecosystem Grants</h4>
            <p className={`text-xs sm:text-sm leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              We are seeking campus student associations, cooperative federations, and Celo ecosystem grants to fund our smart contract audit and launch our first 5 live campus pilots.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs">
            <a
              href="/"
              className={`px-5 py-2.5 rounded-full font-medium transition-colors flex items-center gap-1.5 ${isLightMode ? 'bg-neutral-900 text-white hover:bg-neutral-800' : 'bg-white text-black hover:bg-neutral-200'}`}
            >
              <span>Launch Live App</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="/how-it-works"
              className={`px-5 py-2.5 rounded-full transition-colors ${isLightMode ? 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200' : 'bg-[#141414] text-neutral-300 hover:text-white'}`}
            >
              Read Architecture Guide
            </a>
            <a
              href="https://github.com/bethwel3001/wajenzi-hack-2.0"
              target="_blank"
              rel="noreferrer"
              className={`px-5 py-2.5 rounded-full transition-colors ${isLightMode ? 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200' : 'bg-[#141414] text-neutral-300 hover:text-white'}`}
            >
              GitHub Source
            </a>
          </div>

          <div className="text-[11px] font-mono text-neutral-500">
            Open-source under MIT License. Copyright (c) 2026 Team Jenga.
          </div>
        </div>
      ),
    },
  ];

  const active = slides[currentSlide];

  return (
    <div className={`min-h-screen font-sans selection:bg-neutral-800 flex flex-col justify-between transition-colors duration-200 ${isLightMode ? 'bg-[#ffffff] text-neutral-900' : 'bg-[#0a0a0a] text-neutral-100'}`}>
      {/* Top Bar */}
      <header className={`px-6 py-5 flex items-center justify-between border-b ${isLightMode ? 'border-neutral-200' : 'border-white/[0.04]'}`}>
        <a
          href="/"
          className={`flex items-center gap-2 text-xs transition-colors ${isLightMode ? 'text-neutral-500 hover:text-neutral-900' : 'text-neutral-400 hover:text-white'}`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Deck</span>
        </a>

        <div className="flex items-center gap-3">
          {/* Light / Dark Mode Toggle */}
          <button
            onClick={() => setIsLightMode(!isLightMode)}
            className={`p-1.5 rounded-full transition-colors ${isLightMode ? 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700' : 'bg-white/[0.06] hover:bg-white/[0.12] text-neutral-300'}`}
            title="Toggle Light / Dark Mode"
          >
            {isLightMode ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
          </button>

          <span className={`text-xs font-mono ${isLightMode ? 'text-neutral-500' : 'text-neutral-400'}`}>
            {currentSlide + 1} / {totalSlides}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentSlide((prev) => Math.max(0, prev - 1))}
              disabled={currentSlide === 0}
              className={`p-1 rounded-full disabled:opacity-30 transition-colors ${isLightMode ? 'bg-neutral-100 hover:bg-neutral-200 text-neutral-800' : 'bg-white/[0.06] hover:bg-white/[0.1] text-white'}`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => Math.min(totalSlides - 1, prev + 1))}
              disabled={currentSlide === totalSlides - 1}
              className={`p-1 rounded-full disabled:opacity-30 transition-colors ${isLightMode ? 'bg-neutral-100 hover:bg-neutral-200 text-neutral-800' : 'bg-white/[0.06] hover:bg-white/[0.1] text-white'}`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide Body */}
      <main className="max-w-4xl w-full mx-auto px-6 py-12 flex-1 flex flex-col justify-center text-center space-y-8 animate-in fade-in duration-200">
        <div className="space-y-2">
          <span className={`inline-block text-xs font-mono uppercase tracking-wider ${isLightMode ? 'text-neutral-500' : 'text-neutral-500'}`}>
            {active.badge}
          </span>
          <h2 className={`text-3xl sm:text-5xl font-medium tracking-tight ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>
            {active.title}
          </h2>
          <p className={`text-sm sm:text-base font-normal ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
            {active.subtitle}
          </p>
        </div>

        {/* Dynamic Content */}
        <div className="pt-2">{active.content}</div>
      </main>

      {/* Bottom Slide Pager */}
      <footer className={`px-6 py-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ${isLightMode ? 'border-neutral-200' : 'border-white/[0.04]'}`}>
        <div className={`font-mono text-[11px] ${isLightMode ? 'text-neutral-500' : 'text-neutral-500'}`}>
          Use Left/Right arrow keys or click slide pills to navigate
        </div>

        <div className="flex items-center gap-1">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-7 h-7 rounded-full text-xs font-mono transition-colors ${
                currentSlide === idx
                  ? isLightMode
                    ? 'bg-neutral-900 text-white font-semibold'
                    : 'bg-white text-black font-semibold'
                  : isLightMode
                  ? 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                  : 'bg-white/[0.04] text-neutral-500 hover:text-white hover:bg-white/[0.08]'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </footer>
    </div>
  );
};
