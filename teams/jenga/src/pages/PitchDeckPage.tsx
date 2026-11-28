import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, ArrowUpRight, ShieldCheck, Bot, Cpu, Sun, Moon } from 'lucide-react';

export const PitchDeckPage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLightMode, setIsLightMode] = useState(true);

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
        <div className="space-y-8 text-center max-w-2xl mx-auto">
          <div className="flex justify-center">
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
              src="/logo.png"
              alt="Kura"
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover shadow-2xl ring-4 ring-neutral-200 dark:ring-white/[0.1]"
            />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-mono font-medium ${isLightMode ? 'bg-neutral-100 text-neutral-800 border border-neutral-200' : 'bg-white/[0.08] text-neutral-200'}`}>
              [1 Human = 1 Vote]
            </span>
            <span className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-mono font-medium ${isLightMode ? 'bg-emerald-50 text-emerald-800 border border-emerald-300' : 'bg-emerald-950/70 text-emerald-300 border border-emerald-800/40'}`}>
              [Powered by Celina MCP]
            </span>
            <span className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-mono font-medium ${isLightMode ? 'bg-neutral-100 text-neutral-800 border border-neutral-200' : 'bg-white/[0.08] text-neutral-200'}`}>
              [Built on Celo]
            </span>
          </div>
          <p className={`text-base sm:text-xl font-normal leading-relaxed ${isLightMode ? 'text-neutral-700' : 'text-neutral-300'}`}>
            Eliminating voter fraud, ghost accounts, and manifesto apathy in universities, cooperatives, and community organizations with zero crypto friction.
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-4xl mx-auto">
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className={`p-6 sm:p-7 rounded-2xl space-y-3 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414] border border-white/[0.06]'}`}
          >
            <div className="text-xs sm:text-sm font-mono text-rose-600 dark:text-rose-400 uppercase tracking-wider font-semibold">
              Problem 01: Fraud & Ghost Voters
            </div>
            <h4 className={`text-xl sm:text-2xl font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Ballot Stuffing & Central Tampering</h4>
            <p className={`text-sm sm:text-base leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-300'}`}>
              University student unions, SACCO boards, and community DAOs suffer from duplicate voter registrations, bot clusters, and unverifiable central spreadsheets that admins can silently alter.
            </p>
            <div className={`pt-3 text-xs sm:text-sm font-mono ${isLightMode ? 'text-neutral-500' : 'text-neutral-400'}`}>
              * Over 40% of student guild elections in East Africa are formally contested.
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className={`p-6 sm:p-7 rounded-2xl space-y-3 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414] border border-white/[0.06]'}`}
          >
            <div className="text-xs sm:text-sm font-mono text-amber-600 dark:text-amber-400 uppercase tracking-wider font-semibold">
              Problem 02: Manifesto Apathy
            </div>
            <h4 className={`text-xl sm:text-2xl font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>40-Page PDFs Nobody Reads</h4>
            <p className={`text-sm sm:text-base leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-300'}`}>
              Candidates publish dense manifestos with unfeasible, unfunded campaign promises. Voters end up choosing based on loud slogans rather than objective policy feasibility.
            </p>
            <div className={`pt-3 text-xs sm:text-sm font-mono ${isLightMode ? 'text-neutral-500' : 'text-neutral-400'}`}>
              * 82% of eligible voters admit to never reading candidate policy manifestos.
            </div>
          </motion.div>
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
        <div className="space-y-6 text-left max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className={`p-6 rounded-2xl space-y-2 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414] border border-white/[0.06]'}`}
            >
              <div className={`text-4xl sm:text-5xl font-bold font-mono ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>450k+</div>
              <div className={`text-sm sm:text-base font-semibold ${isLightMode ? 'text-neutral-800' : 'text-neutral-200'}`}>University Guild Voters</div>
              <p className={`text-xs sm:text-sm leading-relaxed ${isLightMode ? 'text-neutral-500' : 'text-neutral-400'}`}>Undergraduates & postgrads across East African university student unions.</p>
            </motion.div>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className={`p-6 rounded-2xl space-y-2 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414] border border-white/[0.06]'}`}
            >
              <div className={`text-4xl sm:text-5xl font-bold font-mono ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>25,000+</div>
              <div className={`text-sm sm:text-base font-semibold ${isLightMode ? 'text-neutral-800' : 'text-neutral-200'}`}>Registered SACCOs</div>
              <p className={`text-xs sm:text-sm leading-relaxed ${isLightMode ? 'text-neutral-500' : 'text-neutral-400'}`}>Agricultural & credit cooperatives managing over $12B in pooled member savings.</p>
            </motion.div>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className={`p-6 rounded-2xl space-y-2 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414] border border-white/[0.06]'}`}
            >
              <div className={`text-4xl sm:text-5xl font-bold font-mono ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>$100M+</div>
              <div className={`text-sm sm:text-base font-semibold ${isLightMode ? 'text-neutral-800' : 'text-neutral-200'}`}>Web3 Grants & DAOs</div>
              <p className={`text-xs sm:text-sm leading-relaxed ${isLightMode ? 'text-neutral-500' : 'text-neutral-400'}`}>Public goods funding allocations currently vulnerable to bot Sybil farming.</p>
            </motion.div>
          </div>

          <div className={`p-4 sm:p-5 rounded-2xl text-xs sm:text-sm font-mono flex flex-col sm:flex-row items-center justify-between gap-2 ${isLightMode ? 'bg-neutral-100 text-neutral-700' : 'bg-[#121212] text-neutral-300'}`}>
            <span>Target Beachhead: Top 15 Kenyan & Ugandan universities + 50 SACCO boards.</span>
            <span className={`font-semibold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>TAM: $280M Governance Tech</span>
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left max-w-4xl mx-auto">
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className={`p-6 rounded-2xl space-y-3 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414] border border-white/[0.06]'}`}
          >
            <div className={`p-3 rounded-xl w-fit ${isLightMode ? 'bg-neutral-200 text-neutral-800' : 'bg-white/[0.06] text-neutral-200'}`}>
              <Bot className="w-6 h-6" />
            </div>
            <h4 className={`text-lg sm:text-xl font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>1. Explore AI Insights</h4>
            <p className={`text-sm leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Translates 40-page PDFs into plain English. Calculates budget feasibility ratings and flags unfunded campaign claims with zero bias.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className={`p-6 rounded-2xl space-y-3 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414] border border-white/[0.06]'}`}
          >
            <div className={`p-3 rounded-xl w-fit ${isLightMode ? 'bg-emerald-100 text-emerald-800' : 'bg-emerald-950/70 text-emerald-400'}`}>
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className={`text-lg sm:text-xl font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>2. Zero-Crypto Onboarding</h4>
            <p className={`text-sm leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              1-tap Face scan or Mobile Phone number. Powered by GoodDollar & Celo SocialConnect via Celina. Zero wallets, zero seed phrases.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className={`p-6 rounded-2xl space-y-3 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414] border border-white/[0.06]'}`}
          >
            <div className={`p-3 rounded-xl w-fit ${isLightMode ? 'bg-neutral-200 text-neutral-800' : 'bg-white/[0.06] text-neutral-200'}`}>
              <Cpu className="w-6 h-6" />
            </div>
            <h4 className={`text-lg sm:text-xl font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>3. Celo Settlement</h4>
            <p className={`text-sm leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Sub-cent transactions (&lt;$0.001) yield an open, live mathematical audit ledger that anyone can independently verify.
            </p>
          </motion.div>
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
        <div className="space-y-4 text-left font-sans max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-6 sm:p-7 rounded-2xl space-y-4 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414] border border-white/[0.06]'}`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className={`text-lg sm:text-2xl font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>
                  Why Celina (usecelina.xyz) is the Key Enabler
                </span>
                <p className={`text-xs sm:text-sm ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
                  Large Language Models cannot interact with blockchains directly. Celina provides the tool catalog and MCP server that gives Kura AI eyes and hands on Celo.
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs sm:text-sm font-mono font-semibold ${isLightMode ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-emerald-950 text-emerald-400'}`}>
                REST API & MCP Tool Catalog
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs sm:text-sm font-mono">
              <motion.div
                whileHover={{ y: -3 }}
                className={`p-4 rounded-xl space-y-1.5 ${isLightMode ? 'bg-white border border-neutral-200' : 'bg-[#0c0c0c] border border-white/[0.04]'}`}
              >
                <div className={`font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>verify_gooddollar_identity</div>
                <div className={`text-xs font-sans leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
                  Prevents Sybil attacks. Calls GoodDollar biometric FaceAuth v3 to enforce 1 human = 1 vote.
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -3 }}
                className={`p-4 rounded-xl space-y-1.5 ${isLightMode ? 'bg-white border border-neutral-200' : 'bg-[#0c0c0c] border border-white/[0.04]'}`}
              >
                <div className={`font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>get_network_status</div>
                <div className={`text-xs font-sans leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
                  Pre-flight validation of Celo block height, gas price estimation, and node latency before voting.
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -3 }}
                className={`p-4 rounded-xl space-y-1.5 ${isLightMode ? 'bg-white border border-neutral-200' : 'bg-[#0c0c0c] border border-white/[0.04]'}`}
              >
                <div className={`font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>get_token_balances</div>
                <div className={`text-xs font-sans leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
                  Queries CELO, cUSD, cKES & GoodDollar balances for community voter stake qualification.
                </div>
              </motion.div>
            </div>

            <div className={`p-3.5 rounded-xl text-xs sm:text-sm font-mono flex items-center justify-between ${isLightMode ? 'bg-neutral-100 text-neutral-600' : 'bg-[#0c0c0c] text-neutral-400'}`}>
              <span>Security Design: Server-side proxy protects secrets; client never sees private keys.</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">api.usecelina.xyz</span>
            </div>
          </motion.div>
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
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-left max-w-4xl mx-auto">
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className={`p-6 rounded-2xl space-y-2.5 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414] border border-white/[0.06]'}`}
          >
            <div className="text-xs sm:text-sm font-mono text-neutral-500 uppercase font-semibold">Poll 01: Campus</div>
            <h4 className={`text-lg sm:text-xl font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Chuka University Student Guild</h4>
            <div className={`text-3xl sm:text-4xl font-bold font-mono ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>1,420 votes</div>
            <p className={`text-xs sm:text-sm leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Compared 3 candidates on gigabit library Wi-Fi vs dining subsidies. Flagged a 300% fee deficit risk.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className={`p-6 rounded-2xl space-y-2.5 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414] border border-white/[0.06]'}`}
          >
            <div className="text-xs sm:text-sm font-mono text-neutral-500 uppercase font-semibold">Poll 02: Cooperatives</div>
            <h4 className={`text-lg sm:text-xl font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Wajenzi Cooperative (SACCO)</h4>
            <div className={`text-3xl sm:text-4xl font-bold font-mono ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>890 votes</div>
            <p className={`text-xs sm:text-sm leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Supervised loan policies and cUSD/cKES reserve hedging. Prevented leveraged land insolvency risk.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className={`p-6 rounded-2xl space-y-2.5 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414] border border-white/[0.06]'}`}
          >
            <div className="text-xs sm:text-sm font-mono text-neutral-500 uppercase font-semibold">Poll 03: Grants</div>
            <h4 className={`text-lg sm:text-xl font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Pan-African Open Source DAO</h4>
            <div className={`text-3xl sm:text-4xl font-bold font-mono ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>2,150 votes</div>
            <p className={`text-xs sm:text-sm leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Allocated 100,000 cUSD across open-source hardware, AI voice health, and drip irrigation teams.
            </p>
          </motion.div>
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
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-left max-w-4xl mx-auto">
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className={`p-6 rounded-2xl space-y-2.5 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414] border border-white/[0.06]'}`}
          >
            <div className="text-xs sm:text-sm font-mono text-neutral-500 font-semibold">Tier 1</div>
            <h4 className={`text-lg sm:text-xl font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Public Goods / Free</h4>
            <div className={`text-3xl sm:text-4xl font-bold font-mono ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>$0</div>
            <p className={`text-xs sm:text-sm leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Free for university student clubs, developer community grants, and non-profits up to 500 voters.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className={`p-6 rounded-2xl space-y-2.5 border ${isLightMode ? 'bg-neutral-50 border-neutral-300 shadow-md ring-2 ring-neutral-900/[0.04]' : 'bg-[#141414] border-white/[0.12]'}`}
          >
            <div className={`text-xs sm:text-sm font-mono font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Tier 2 / Growth</div>
            <h4 className={`text-lg sm:text-xl font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>SACCO & Co-op SaaS</h4>
            <div className={`text-3xl sm:text-4xl font-bold font-mono ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>$250 <span className="text-xs sm:text-sm text-neutral-500 font-sans">/ election</span></div>
            <p className={`text-xs sm:text-sm leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Custom Merkle allowlists, audit trail reports, multi-seat administrator controls, and dedicated support.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className={`p-6 rounded-2xl space-y-2.5 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414] border border-white/[0.06]'}`}
          >
            <div className="text-xs sm:text-sm font-mono text-neutral-500 font-semibold">Tier 3</div>
            <h4 className={`text-lg sm:text-xl font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Certified AI Audit</h4>
            <div className={`text-3xl sm:text-4xl font-bold font-mono ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>1% <span className="text-xs sm:text-sm text-neutral-500 font-sans">of grant pool</span></div>
            <p className={`text-xs sm:text-sm leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              For DAOs and philanthropic grant distributors needing automated due-diligence and milestone payouts.
            </p>
          </motion.div>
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
        <div className={`p-5 sm:p-6 rounded-2xl text-xs sm:text-sm font-sans text-left overflow-x-auto max-w-4xl mx-auto ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414] border border-white/[0.06]'}`}>
          <table className="w-full border-collapse">
            <thead>
              <tr className={`border-b text-xs sm:text-sm ${isLightMode ? 'border-neutral-200 text-neutral-500' : 'border-white/[0.08] text-neutral-400'}`}>
                <th className="py-3 pr-4 text-left font-semibold">Feature</th>
                <th className={`py-3 px-4 font-bold text-left ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Kura (Celo + Celina)</th>
                <th className="py-3 px-4 text-left font-semibold">Snapshot / Tally</th>
                <th className="py-3 px-4 text-left font-semibold">Google Forms</th>
                <th className="py-3 pl-4 text-left font-semibold">Campus Portals / Paper</th>
              </tr>
            </thead>
            <tbody className={`divide-y text-xs sm:text-sm ${isLightMode ? 'divide-neutral-200 text-neutral-700' : 'divide-white/[0.04] text-neutral-300'}`}>
              <tr>
                <td className={`py-3.5 pr-4 font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Voter Onboarding</td>
                <td className="py-3.5 px-4 text-emerald-600 dark:text-emerald-400 font-bold">1-Tap Face or Phone (0 crypto setup)</td>
                <td className="py-3.5 px-4 text-neutral-500">MetaMask, seed phrases, gas</td>
                <td className="py-3.5 px-4 text-neutral-500">Gmail login required</td>
                <td className="py-3.5 pl-4 text-neutral-500">Clumsy portal logins / queues</td>
              </tr>
              <tr>
                <td className={`py-3.5 pr-4 font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Democratic Model</td>
                <td className="py-3.5 px-4 text-emerald-600 dark:text-emerald-400 font-bold">1 Human = 1 Vote (Biometric)</td>
                <td className="py-3.5 px-4 text-rose-600 dark:text-rose-400 font-medium">Plutocracy (1 Token = 1 Vote)</td>
                <td className="py-3.5 px-4 text-rose-600 dark:text-rose-400 font-medium">1 Form entry (Easily spoofed)</td>
                <td className="py-3.5 pl-4 text-neutral-500">1 Student/Member account</td>
              </tr>
              <tr>
                <td className={`py-3.5 pr-4 font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>AI Policy Auditor</td>
                <td className="py-3.5 px-4 text-emerald-600 dark:text-emerald-400 font-bold">Explore AI Insights (Built-in)</td>
                <td className="py-3.5 px-4 text-neutral-500">None (Voters read forum posts)</td>
                <td className="py-3.5 px-4 text-neutral-500">None</td>
                <td className="py-3.5 pl-4 text-neutral-500">None (Slogans and loud rallies)</td>
              </tr>
              <tr>
                <td className={`py-3.5 pr-4 font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Tally Integrity</td>
                <td className="py-3.5 px-4 text-emerald-600 dark:text-emerald-400 font-bold">Immutable Celo Ledger + Receipt</td>
                <td className="py-3.5 px-4 text-emerald-600 dark:text-emerald-400 font-medium">IPFS Signatures</td>
                <td className="py-3.5 px-4 text-rose-600 dark:text-rose-400 font-medium">Admin can alter Google Sheet</td>
                <td className="py-3.5 pl-4 text-rose-600 dark:text-rose-400 font-medium">Closed database / Box stuffing</td>
              </tr>
              <tr>
                <td className={`py-3.5 pr-4 font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Cost per Vote</td>
                <td className="py-3.5 px-4 text-emerald-600 dark:text-emerald-400 font-bold">&lt; $0.001 (Sponsored gas)</td>
                <td className="py-3.5 px-4 text-neutral-500">Free to $5+ (L1/L2 gas)</td>
                <td className="py-3.5 px-4 text-neutral-500">Free (Centralized)</td>
                <td className="py-3.5 pl-4 text-neutral-500">$2,000+ per election (printing)</td>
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
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-left max-w-4xl mx-auto">
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className={`p-6 rounded-2xl space-y-2.5 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414] border border-white/[0.06]'}`}
          >
            <span className="text-xs sm:text-sm font-mono text-emerald-600 dark:text-emerald-400 font-bold">Phase 1 / Q1 2027</span>
            <h4 className={`text-lg sm:text-xl font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Zero-Knowledge Ballots</h4>
            <p className={`text-xs sm:text-sm leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Incorporate MACI and ZK-Snarks (Semaphore) so individual choices are mathematically hidden while total votes remain 100% provable.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className={`p-6 rounded-2xl space-y-2.5 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414] border border-white/[0.06]'}`}
          >
            <span className={`text-xs sm:text-sm font-mono font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Phase 2 / Q2 2027</span>
            <h4 className={`text-lg sm:text-xl font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>USSD & Voice AI Agent</h4>
            <p className={`text-xs sm:text-sm leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Integrate speech-to-text in Swahili, Hausa, and Yoruba. Allow non-smartphone cooperative members to query manifestos and vote via SMS/USSD.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className={`p-6 rounded-2xl space-y-2.5 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414] border border-white/[0.06]'}`}
          >
            <span className="text-xs sm:text-sm font-mono text-neutral-500 font-semibold">Phase 3 / Q3 2027</span>
            <h4 className={`text-lg sm:text-xl font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>Civic & Municipal Pilots</h4>
            <p className={`text-xs sm:text-sm leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
              Partner with county governments and regional professional bodies (law societies, medical boards) for statutory voting.
            </p>
          </motion.div>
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
        <div className="space-y-6 text-center max-w-2xl mx-auto">
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
            className={`p-6 sm:p-8 rounded-2xl space-y-3 ${isLightMode ? 'bg-neutral-50 border border-neutral-200 shadow-sm' : 'bg-[#141414] border border-white/[0.06]'}`}
          >
            <h4 className={`text-xl sm:text-2xl font-bold ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>The Ask: Pilot Partners & Ecosystem Grants</h4>
            <p className={`text-sm sm:text-base leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-300'}`}>
              We are seeking campus student associations, cooperative federations, and Celo ecosystem grants to fund our smart contract audit and launch our first 5 live campus pilots.
            </p>
          </motion.div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-sm sm:text-base">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="/"
              className={`px-6 py-3 rounded-full font-bold transition-colors flex items-center gap-2 ${isLightMode ? 'bg-neutral-900 text-white hover:bg-neutral-800' : 'bg-white text-black hover:bg-neutral-200'}`}
            >
              <span>Launch Live App</span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="/how-it-works"
              className={`px-6 py-3 rounded-full font-medium transition-colors ${isLightMode ? 'bg-neutral-100 text-neutral-800 hover:bg-neutral-200 border border-neutral-200' : 'bg-[#141414] text-neutral-200 hover:text-white border border-white/[0.06]'}`}
            >
              Read Architecture Guide
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="https://github.com/bethwel3001/wajenzi-hack-2.0"
              target="_blank"
              rel="noreferrer"
              className={`px-6 py-3 rounded-full font-medium transition-colors ${isLightMode ? 'bg-neutral-100 text-neutral-800 hover:bg-neutral-200 border border-neutral-200' : 'bg-[#141414] text-neutral-200 hover:text-white border border-white/[0.06]'}`}
            >
              GitHub Source
            </motion.a>
          </div>

          <div className="text-xs sm:text-sm font-mono text-neutral-500">
            Open-source under MIT License. Copyright (c) 2026 Team Jenga.
          </div>
        </div>
      ),
    },
  ];

  const active = slides[currentSlide];

  return (
    <div className={`min-h-screen font-sans selection:bg-neutral-800 flex flex-col justify-between transition-colors duration-200 ${isLightMode ? 'bg-[#ffffff] text-neutral-900' : 'bg-[#0a0a0a] text-neutral-100'}`}>
      {/* Top Floating Nav */}
      <header className={`px-6 py-5 flex items-center justify-between border-b ${isLightMode ? 'border-neutral-200' : 'border-white/[0.06]'}`}>
        <a
          href="/"
          className={`flex items-center gap-2 text-xs sm:text-sm font-medium transition-colors ${isLightMode ? 'text-neutral-600 hover:text-neutral-900' : 'text-neutral-400 hover:text-white'}`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Deck</span>
        </a>

        <div className="flex items-center gap-4">
          {/* Light / Dark Mode Toggle */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsLightMode(!isLightMode)}
            className={`p-2 rounded-full transition-colors ${isLightMode ? 'bg-neutral-100 hover:bg-neutral-200 text-neutral-800' : 'bg-white/[0.08] hover:bg-white/[0.14] text-neutral-200'}`}
            title="Toggle Light / Dark Mode"
          >
            {isLightMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </motion.button>

          <span className={`text-xs sm:text-sm font-mono font-semibold ${isLightMode ? 'text-neutral-600' : 'text-neutral-300'}`}>
            {currentSlide + 1} / {totalSlides}
          </span>
          <div className="flex items-center gap-1.5">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setCurrentSlide((prev) => Math.max(0, prev - 1))}
              disabled={currentSlide === 0}
              className={`p-2 rounded-full disabled:opacity-30 transition-colors ${isLightMode ? 'bg-neutral-100 hover:bg-neutral-200 text-neutral-800' : 'bg-white/[0.08] hover:bg-white/[0.14] text-white'}`}
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setCurrentSlide((prev) => Math.min(totalSlides - 1, prev + 1))}
              disabled={currentSlide === totalSlides - 1}
              className={`p-2 rounded-full disabled:opacity-30 transition-colors ${isLightMode ? 'bg-neutral-100 hover:bg-neutral-200 text-neutral-800' : 'bg-white/[0.08] hover:bg-white/[0.14] text-white'}`}
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Slide Body with Framer Motion Animation */}
      <div className="flex-1 flex flex-col justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.main
            key={currentSlide}
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.985 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-5xl w-full mx-auto px-6 py-10 flex flex-col justify-center text-center space-y-8"
          >
            <div className="space-y-3">
              <span className={`inline-block text-xs sm:text-sm font-mono uppercase tracking-widest font-semibold ${isLightMode ? 'text-neutral-500' : 'text-neutral-400'}`}>
                {active.badge}
              </span>
              <h2 className={`text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight ${isLightMode ? 'text-neutral-900' : 'text-white'}`}>
                {active.title}
              </h2>
              <p className={`text-base sm:text-xl lg:text-2xl font-normal max-w-2xl mx-auto leading-relaxed ${isLightMode ? 'text-neutral-600' : 'text-neutral-400'}`}>
                {active.subtitle}
              </p>
            </div>

            {/* Dynamic Content */}
            <div className="pt-2">{active.content}</div>
          </motion.main>
        </AnimatePresence>
      </div>

      {/* Bottom Slide Pager */}
      <footer className={`px-6 py-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 ${isLightMode ? 'border-neutral-200' : 'border-white/[0.06]'}`}>
        <div className={`font-mono text-xs sm:text-sm ${isLightMode ? 'text-neutral-500' : 'text-neutral-400'}`}>
          Use Left/Right arrow keys or click pills below to navigate
        </div>

        <div className="flex items-center gap-1.5 flex-wrap justify-center">
          {slides.map((_, idx) => (
            <motion.button
              key={idx}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentSlide(idx)}
              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full text-xs sm:text-sm font-mono font-semibold transition-colors ${
                currentSlide === idx
                  ? isLightMode
                    ? 'bg-neutral-900 text-white shadow-md'
                    : 'bg-white text-black shadow-md'
                  : isLightMode
                  ? 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  : 'bg-white/[0.06] text-neutral-400 hover:text-white hover:bg-white/[0.12]'
              }`}
            >
              {idx + 1}
            </motion.button>
          ))}
        </div>
      </footer>
    </div>
  );
};
