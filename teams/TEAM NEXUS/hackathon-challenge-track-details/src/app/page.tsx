"use client";
import { useEffect, useMemo, useState } from "react";
import {
  ShieldCheck, Sparkles, Cloud, Wallet, ArrowRight, Search, MapPin, Users,
  Zap, HeartHandshake, Rocket, Terminal, FileCode2, CheckCircle2, X,
  Trophy, Coins, Globe, Building2, FlaskConical, BookOpen, ChevronRight,
  BadgeCheck, Link2, Loader2, Plus, TrendingUp, Leaf, Droplets, GraduationCap, Tractor, Sun,
} from "lucide-react";

type Project = any;
const CATS = ["All", "Energy", "Water", "Agriculture", "Health", "Education", "Community"];
const catIcon = (c: string) => c === "Water" ? <Droplets className="w-4 h-4" /> : c === "Education" ? <GraduationCap className="w-4 h-4" /> : c === "Agriculture" ? <Tractor className="w-4 h-4" /> : c === "Energy" ? <Sun className="w-4 h-4" /> : <Leaf className="w-4 h-4" />;
const money = (n: number) => `$${(n || 0).toLocaleString()}`;
const short = (s: string) => s ? `${s.slice(0, 10)}…${s.slice(-6)}` : "—";

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<Project | null>(null);
  const [toast, setToast] = useState("");
  const [busy, setBusy] = useState("");

  // forms
  const [form, setForm] = useState({ title: "", description: "", category: "Energy", location: "Nairobi, Kenya", teamName: "", builder: "", fundingGoal: 5000, beneficiaries: 500 });
  const [fundAmt, setFundAmt] = useState(50);
  const [donor, setDonor] = useState("");
  const [claim, setClaim] = useState("We installed solar panels for 800 students in Turkana, Kenya. Each classroom has meter-tracked lighting, GPS photos monthly, and the county education office is our local partner.");
  const [verifyResult, setVerifyResult] = useState<any>(null);
  const [deployLogs, setDeployLogs] = useState<string[]>([]);

  async function load() {
    const [a, b] = await Promise.all([fetch("/api/projects").then(r => r.json()), fetch("/api/stats").then(r => r.json())]);
    setProjects(a.projects || []); setStats(b); setLoading(false);
  }
  useEffect(() => { load(); }, []);
  function notify(m: string) { setToast(m); setTimeout(() => setToast(""), 4200); }

  const filtered = useMemo(() => projects.filter(p =>
    (cat === "All" || p.category === cat) &&
    (`${p.title} ${p.location} ${p.teamName} ${p.category}`.toLowerCase().includes(q.toLowerCase()))
  ), [projects, cat, q]);

  async function submitProject(e: React.FormEvent) {
    e.preventDefault(); setBusy("submit");
    const res = await fetch("/api/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    const data = await res.json(); setBusy("");
    if (data.project) {
      notify(`Celina verdict: ${data.project.aiVerdict} · Score ${data.project.impactScore}/100 ${data.project.celoTxHash ? "· Proof minted on Celo ✓" : ""}`);
      setForm({ title: "", description: "", category: "Energy", location: "Nairobi, Kenya", teamName: "", builder: "", fundingGoal: 5000, beneficiaries: 500 });
      await load(); document.getElementById("explore")?.scrollIntoView({ behavior: "smooth" });
    } else notify(data.error || "Could not submit");
  }

  async function fund() {
    if (!selected) return; setBusy("fund");
    const res = await fetch(`/api/projects/${selected.id}/fund`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ donor: donor || "Anonymous donor", amount: fundAmt }) });
    const data = await res.json(); setBusy("");
    if (data.project) { setSelected(data.project); notify(`Sent ${fundAmt} cUSD on Celo ✓ Tx ${short(data.funding.txHash)}`); await load(); }
  }

  async function deploy(p: Project) {
    setBusy("deploy"); setDeployLogs(["$ primecloud deploy --dockerfile ./Dockerfile", "Building on PrimeCloud…"]);
    const res = await fetch(`/api/projects/${p.id}/deploy`, { method: "POST" });
    const data = await res.json(); setBusy("");
    if (data.deployment) { setDeployLogs(data.deployment.logs); if (selected) setSelected(data.project); notify(`Live on PrimeCloud → ${data.deployment.url}`); await load(); }
  }

  async function runVerify() {
    setBusy("verify"); setVerifyResult(null);
    const res = await fetch("/api/celina/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: claim }) });
    const data = await res.json(); setBusy(""); setVerifyResult(data);
    if (data.verdict) notify(`Celina: ${data.verdict} · ${data.score}/100`);
  }

  return (
    <main className="min-h-screen bg-[#0B120E] text-[#EDF2E9] overflow-x-hidden">
      {/* NAV */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#0B120E]/85 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-3">
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <span className="w-9 h-9 rounded-xl bg-[#D9FF4A] text-black grid place-items-center font-display font-bold text-lg">I</span>
            <span className="leading-none"><b className="font-display text-[19px] tracking-tight block">IMARA</b><span className="text-[10px] tracking-[0.18em] text-[#9DB3A0]">WAJENZI HACK 2.0</span></span>
          </a>
          <nav className="hidden lg:flex items-center gap-6 text-sm text-[#C6D2C3]">
            <a href="#explore" className="hover:text-white">Explore</a><a href="#celina" className="hover:text-white">Celina AI</a>
            <a href="#primecloud" className="hover:text-white">PrimeCloud</a><a href="#submit" className="hover:text-white">Submit</a><a href="#judges" className="hover:text-white">For Judges</a>
          </nav>
          <div className="flex items-center gap-2">
            <span className="hidden md:flex items-center gap-1.5 text-xs font-mono2 bg-white/5 border border-white/10 rounded-full px-3 py-1.5"><Wallet className="w-3.5 h-3.5 text-[#35D07F]" /> 0x7a3f…Celo</span>
            <a href="#submit" className="bg-[#D9FF4A] text-black text-sm font-bold px-4 py-2.5 rounded-full hover:bg-[#FCFF52]">Submit project <ArrowRight className="w-4 h-4 inline -mt-0.5" /></a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 lg:pt-16 pb-12 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <div className="flex flex-wrap gap-2 mb-5">
            <span className="inline-flex items-center gap-1.5 bg-[#35D07F]/15 text-[#7CE7AC] border border-[#35D07F]/30 text-xs font-semibold px-3 py-1.5 rounded-full"><Sparkles className="w-3.5 h-3.5" /> AI &amp; Web3 · CNV Labs Celina</span>
            <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/15 text-xs font-semibold px-3 py-1.5 rounded-full"><Cloud className="w-3.5 h-3.5 text-[#D9FF4A]" /> Cloud · PrimeCloud</span>
          </div>
          <h1 className="font-display font-bold leading-[0.95] tracking-tight text-[52px] sm:text-[72px]">Verify.<br /><span className="text-[#D9FF4A]">Fund.</span> Deploy.</h1>
          <p className="mt-5 text-lg text-[#C6D2C3] max-w-[540px] leading-relaxed">Grassroots builders do real work donors never hear about. <b className="text-white">IMARA</b> sends every claim to <b className="text-white">Celina AI</b>, mints a Proof-of-Impact on <b className="text-white">Celo</b>, collects transparent <b className="text-white">cUSD</b> funding — then ships the builder&apos;s app on <b className="text-white">PrimeCloud</b> in one click.</p>
          <div className="flex flex-wrap gap-3 mt-7">
            <a href="#explore" className="bg-white text-black font-bold px-6 py-3.5 rounded-full">Explore verified projects</a>
            <button onClick={() => { document.getElementById("celina")?.scrollIntoView({ behavior: "smooth" }); }} className="border border-white/25 font-semibold px-6 py-3.5 rounded-full hover:bg-white/10">▶ Try Celina AI live</button>
          </div>
          <div className="grid grid-cols-4 gap-3 mt-9 max-w-[540px]">
            {[[stats?.totalProjects ?? "—", "Projects"], [money(stats?.totalRaised || 0), "cUSD raised"], [(stats?.beneficiaries || 0).toLocaleString(), "People reached"], [`${stats?.avgScore || 0}/100`, "Avg AI score"]].map(([v, l]) => (
              <div key={l as string} className="border-t-2 border-[#D9FF4A]/60 pt-2.5"><p className="font-display font-bold text-xl sm:text-2xl">{v}</p><p className="text-[11px] tracking-wide text-[#9DB3A0] uppercase mt-0.5">{l}</p></div>
            ))}
          </div>
          <p className="mt-6 text-xs font-mono2 text-[#7E937F] flex flex-wrap gap-x-4 gap-y-1">
            <span>POST usecelina.xyz/api</span><span>Chain: Celo · cUSD</span><span>Deploy: primecloud.cloud</span>
          </p>
        </div>
        <div className="lg:col-span-6 relative">
          <div className="rounded-[28px] overflow-hidden border border-white/15 relative">
            <img src="/images/hero-community.jpg" alt="Solar classrooms in Kenya" className="w-full h-[420px] sm:h-[500px] object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 pt-16">
              <div className="flex items-end justify-between gap-3 flex-wrap">
                <div><p className="text-xs tracking-widest text-[#D9FF4A] font-bold">TOP VERIFIED · TURKANA, KENYA</p><p className="font-display font-bold text-2xl mt-1">Solar Classrooms</p><p className="text-sm text-white/70">1,240 students · Jua Kali Labs</p></div>
                <div className="bg-[#D9FF4A] text-black rounded-2xl px-4 py-3 text-center"><p className="font-display font-bold text-2xl leading-none">94</p><p className="text-[10px] font-bold tracking-wider mt-1">CELINA SCORE</p></div>
              </div>
            </div>
            <div className="absolute top-4 left-4 bg-black/70 backdrop-blur border border-white/20 rounded-full px-3 py-1.5 text-xs flex items-center gap-1.5"><BadgeCheck className="w-4 h-4 text-[#35D07F]" /> Proof-of-Impact on Celo</div>
          </div>
          <div className="absolute -bottom-5 left-5 right-5 sm:right-auto bg-[#142118] border border-white/15 rounded-2xl px-4 py-3 flex items-center gap-3 shadow-2xl">
            <span className="w-2.5 h-2.5 rounded-full bg-[#35D07F] animate-pulse shrink-0" />
            <p className="text-xs font-mono2 text-[#B9CBB6] truncate">celo tx 0x8f2e…a41c · block 31,240,137 · celoscan.io ✓</p>
          </div>
        </div>
      </section>

      {/* PARTNER PROOF STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-14">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="rounded-3xl bg-[#35D07F] text-[#07130B] p-6 sm:p-7">
            <div className="flex items-center justify-between"><p className="font-display font-bold text-xl flex items-center gap-2"><Sparkles className="w-5 h-5" /> Track 1 · Celina + Celo</p><span className="text-[11px] font-mono2 bg-black/15 px-2.5 py-1 rounded-full">usecelina.xyz/api</span></div>
            <p className="mt-3 text-[15px] leading-relaxed text-[#0E2A18]">Every submission is verified by <b>Celina AI</b> (score, summary, risks). Verified claims mint a <b>Proof-of-Impact on Celo</b> — wallet, tx hash &amp; block stored in Postgres, funding in <b>cUSD</b>. Try it below — no signup.</p>
            <a href="#celina" className="inline-flex items-center gap-1 font-bold mt-4 text-sm underline underline-offset-4">Run a live verification <ChevronRight className="w-4 h-4" /></a>
          </div>
          <div className="rounded-3xl bg-[#FCFF52] text-[#141405] p-6 sm:p-7">
            <div className="flex items-center justify-between"><p className="font-display font-bold text-xl flex items-center gap-2"><Cloud className="w-5 h-5" /> Track 2 · PrimeCloud</p><span className="text-[11px] font-mono2 bg-black/10 px-2.5 py-1 rounded-full">primecloud.cloud</span></div>
            <p className="mt-3 text-[15px] leading-relaxed text-[#2A2A0E]">This repo ships a production <b>Dockerfile</b>. Any verified project deploys from it to <b>PrimeCloud</b> — build logs, region, healthcheck and a live <b>*.primecloud.cloud</b> URL appear in the console below.</p>
            <a href="#primecloud" className="inline-flex items-center gap-1 font-bold mt-4 text-sm underline underline-offset-4">Open the deploy console <ChevronRight className="w-4 h-4" /></a>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-14">
        <div className="grid sm:grid-cols-3 gap-4">
          {[["01", "Builder submits a claim", "What they built, where, for whom — with numbers. Takes 60 seconds, no wallet needed to start.", ShieldCheck], ["02", "Celina AI verifies · Celo proves it", "AI scores credibility & flags risks. Passing projects get an on-chain Proof-of-Impact anyone can check.", Sparkles], ["03", "Donors fund · PrimeCloud ships it", "cUSD goes to the project wallet transparently. The builder's app deploys from Dockerfile in one click.", Rocket]].map(([n, t, d, Icon]: any) => (
            <div key={n} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <div className="flex items-center justify-between"><span className="font-display font-bold text-[#D9FF4A] text-lg">{n}</span><Icon className="w-5 h-5 text-[#9DB3A0]" /></div>
              <h3 className="font-display font-semibold text-lg mt-4">{t}</h3><p className="text-sm text-[#A9BBA6] mt-2 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EXPLORE */}
      <section id="explore" className="bg-[#F3EFE3] text-[#101812] rounded-t-[36px] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="text-xs font-bold tracking-[0.2em] text-[#5B7050]">VERIFIED ON CELINA · FUNDED ON CELO</p><h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight mt-2">Projects donors<br />can actually trust.</h2></div>
            <div className="flex items-center gap-2 bg-white border border-black/10 rounded-full px-4 py-3 w-full sm:w-[320px]"><Search className="w-4 h-4 text-black/40" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search place, team, project…" className="bg-transparent outline-none text-sm w-full placeholder:text-black/35" /></div>
          </div>
          <div className="flex gap-2 mt-7 overflow-x-auto no-scrollbar pb-1">
            {CATS.map(c => <button key={c} onClick={() => setCat(c)} className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold border ${cat === c ? "bg-[#101812] text-white border-[#101812]" : "bg-white border-black/15 hover:border-black/40"}`}>{c}</button>)}
          </div>

          {loading ? <div className="py-20 text-center text-black/50 flex items-center justify-center gap-2"><Loader2 className="w-5 h-5 animate-spin" /> Loading verified projects…</div> : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
              {filtered.map(p => {
                const pct = Math.min(100, Math.round((p.fundingRaised / Math.max(1, p.fundingGoal)) * 100));
                return (
                  <article key={p.id} onClick={() => setSelected(p)} className="bg-white rounded-[24px] overflow-hidden border border-black/10 cursor-pointer hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(16,24,18,0.15)] transition group">
                    <div className="relative h-[190px] overflow-hidden">
                      <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                      <span className="absolute top-3 left-3 bg-black/75 text-white backdrop-blur text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">{catIcon(p.category)} {p.category}</span>
                      <span className={`absolute top-3 right-3 text-[11px] font-bold px-2.5 py-1 rounded-full ${p.aiVerdict === "VERIFIED" ? "bg-[#35D07F] text-[#06230F]" : "bg-[#FCFF52] text-black"}`}>{p.aiVerdict} · {p.impactScore}</span>
                    </div>
                    <div className="p-5">
                      <h3 className="font-display font-bold text-[19px] leading-snug">{p.title}</h3>
                      <p className="text-sm text-black/55 flex items-center gap-1 mt-1.5"><MapPin className="w-3.5 h-3.5" /> {p.location} · {p.teamName}</p>
                      <p className="text-sm text-black/65 mt-3 line-clamp-2 leading-relaxed">{p.aiSummary}</p>
                      <div className="mt-4"><div className="flex justify-between text-xs font-semibold"><span>{money(p.fundingRaised)} <span className="text-black/40 font-normal">cUSD raised</span></span><span>{pct}%</span></div>
                        <div className="h-2 bg-black/10 rounded-full mt-1.5 overflow-hidden"><div className="h-full bg-[#35D07F] rounded-full" style={{ width: `${pct}%` }} /></div></div>
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-black/10 text-xs">
                        <span className="flex items-center gap-1 text-black/55"><Users className="w-3.5 h-3.5" /> {p.beneficiaries.toLocaleString()} people</span>
                        {p.deployed ? <span className="font-bold text-[#7A6D00] bg-[#FCFF52]/70 px-2 py-1 rounded-full">● Live on PrimeCloud</span> : <span className="font-mono2 text-black/45">{short(p.celoTxHash)}</span>}
                      </div>
                    </div>
                  </article>
                );
              })}
              {filtered.length === 0 && <p className="col-span-full text-center py-16 text-black/50">No projects match that search yet — be the first to submit one below.</p>}
            </div>
          )}

          {/* Live feed */}
          {stats?.recentFunding?.length > 0 && (
            <div className="mt-12 grid lg:grid-cols-2 gap-5">
              <div className="bg-[#101812] text-white rounded-[24px] p-6">
                <h3 className="font-display font-bold text-lg flex items-center gap-2"><Coins className="w-5 h-5 text-[#D9FF4A]" /> Latest cUSD funding on Celo</h3>
                <div className="mt-4 space-y-3">{stats.recentFunding.map((f: any) => (
                  <div key={f.id} className="flex items-center justify-between gap-3 text-sm border-b border-white/10 pb-3"><div className="min-w-0"><p className="font-semibold truncate">{f.donor}</p><p className="text-xs text-white/45 font-mono2 truncate">{short(f.txHash)} · celoscan.io</p></div><span className="font-display font-bold text-[#7CE7AC] shrink-0">+{f.amount} cUSD</span></div>
                ))}</div>
              </div>
              <div className="bg-white rounded-[24px] border border-black/10 p-6">
                <h3 className="font-display font-bold text-lg flex items-center gap-2"><Trophy className="w-5 h-5 text-[#B49A00]" /> Impact leaderboard</h3>
                <div className="mt-4 space-y-3">{[...projects].sort((a, b) => b.impactScore - a.impactScore).slice(0, 5).map((p, i) => (
                  <button key={p.id} onClick={() => setSelected(p)} className="w-full flex items-center gap-3 text-left text-sm hover:bg-black/[0.03] rounded-xl px-2 py-1.5"><span className="font-display font-bold w-6">{i + 1}.</span><span className="flex-1 min-w-0"><b className="block truncate">{p.title}</b><span className="text-xs text-black/45">{p.location}</span></span><span className="bg-[#101812] text-[#D9FF4A] font-bold text-xs px-2.5 py-1 rounded-full">{p.impactScore}/100</span></button>
                ))}</div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CELINA PLAYGROUND */}
      <section id="celina" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#7CE7AC] flex items-center gap-2"><FlaskConical className="w-4 h-4" /> LIVE DEMO · NO SIGNUP</p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight mt-3">Ask Celina AI:<br />is this claim real?</h2>
            <p className="text-[#A9BBA6] mt-4 leading-relaxed max-w-[480px]">Paste any impact claim. Celina scores credibility, explains its reasoning, flags risks — and if it passes, mints a Proof-of-Impact on Celo. This is the exact call every project submission makes.</p>
            <div className="mt-5 bg-black/40 border border-white/10 rounded-2xl p-4 font-mono2 text-xs text-[#9DB3A0] leading-relaxed overflow-x-auto">
              <p><span className="text-[#D9FF4A]">POST</span> https://usecelina.xyz/api</p>
              <p>{`{ "task": "impact_verification", "chain": "celo",`}</p><p>{`  "prompt": "<your claim>" }`}</p>
              <p className="text-white/35 mt-2">// → score · verdict · summary · risks · Celo tx</p>
            </div>
            <div className="flex gap-2 mt-4 flex-wrap">
              {["Try: add numbers & a partner → score jumps", "Try: vague promise → Celina pushes back"].map(t => <span key={t} className="text-xs bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-[#C6D2C3]">{t}</span>)}
            </div>
          </div>
          <div className="bg-[#122017] border border-white/12 rounded-[24px] p-5 sm:p-6">
            <label className="text-sm font-semibold">Your impact claim</label>
            <textarea value={claim} onChange={e => setClaim(e.target.value)} rows={5} className="w-full mt-2 bg-black/40 border border-white/15 rounded-2xl p-4 text-sm outline-none focus:border-[#35D07F] leading-relaxed" placeholder="e.g. We built…" />
            <button onClick={runVerify} disabled={busy === "verify" || claim.length < 20} className="w-full mt-4 bg-[#35D07F] text-[#06230F] font-bold py-3.5 rounded-full disabled:opacity-50 flex items-center justify-center gap-2">{busy === "verify" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />} Verify with Celina AI</button>
            {verifyResult && (
              <div className="mt-5 border-t border-white/10 pt-5">
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-2xl grid place-items-center font-display font-bold text-2xl shrink-0 ${verifyResult.verdict === "VERIFIED" ? "bg-[#35D07F] text-[#06230F]" : "bg-[#FCFF52] text-black"}`}>{verifyResult.score}</div>
                  <div><p className="font-display font-bold text-xl">{verifyResult.verdict}</p><p className="text-xs text-[#9DB3A0]">{verifyResult.source || verifyResult.endpoint} · Chain: Celo</p></div>
                </div>
                <p className="text-sm text-[#C6D2C3] mt-4 leading-relaxed">{verifyResult.summary}</p>
                <p className="text-sm text-[#F2C94C] mt-2">⚠ {verifyResult.risks}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">{(verifyResult.tags || []).map((t: string) => <span key={t} className="text-[11px] bg-white/8 border border-white/12 px-2.5 py-1 rounded-full">{t}</span>)}</div>
                {verifyResult.txHash && <a href={verifyResult.celoscan} target="_blank" className="mt-4 flex items-center gap-2 text-sm text-[#7CE7AC] font-mono2 break-all hover:underline"><Link2 className="w-4 h-4 shrink-0" /> Proof-of-Impact: {verifyResult.txHash}</a>}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* PRIMECLOUD */}
      <section id="primecloud" className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="rounded-[28px] bg-[#FCFF52] text-[#141405] p-6 sm:p-10 grid lg:grid-cols-2 gap-8">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] flex items-center gap-2"><Cloud className="w-4 h-4" /> PRIMECLOUD · PRIME CLOUD.CLOUD</p>
            <h2 className="font-display font-bold text-4xl tracking-tight mt-3">One Dockerfile.<br />Live in under a minute.</h2>
            <p className="mt-4 text-[#3A3A12] leading-relaxed max-w-[460px]">IMARA itself ships from the <b>Dockerfile in this repo</b>. Pick any verified project on the right and deploy it — PrimeCloud builds the image, runs the healthcheck and gives it a public URL.</p>
            <div className="mt-5 bg-[#141405] text-[#E8EAC8] rounded-2xl p-4 font-mono2 text-xs leading-relaxed overflow-x-auto">
              <p className="text-white/40"># Dockerfile — in this repo, root</p>
              <p>FROM node:22-alpine</p><p>WORKDIR /app · COPY . .</p><p>RUN npm ci &amp;&amp; npm run build</p><p>EXPOSE 3000 · CMD ["npm","start"]</p>
              <p className="text-[#D9FF4A] mt-2">$ primecloud deploy --dockerfile ./Dockerfile</p>
            </div>
            <div className="flex gap-4 mt-5 text-sm font-semibold"><span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> Auto healthcheck</span><span className="flex items-center gap-1.5"><Globe className="w-4 h-4" /> Public URL</span><span className="flex items-center gap-1.5"><Building2 className="w-4 h-4" /> eu-west region</span></div>
          </div>
          <div className="bg-[#101010] text-white rounded-[24px] p-5 sm:p-6 self-start w-full">
            <p className="font-display font-bold flex items-center gap-2"><Terminal className="w-5 h-5 text-[#D9FF4A]" /> PrimeCloud deploy console</p>
            <div className="mt-4 space-y-2 max-h-[220px] overflow-y-auto">
              {projects.filter(p => p.aiVerdict === "VERIFIED").slice(0, 4).map(p => (
                <div key={p.id} className="flex items-center justify-between gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
                  <div className="min-w-0"><p className="font-semibold text-sm truncate">{p.title}</p><p className="text-xs text-white/45 truncate">{p.deployed ? p.deployUrl : "Not deployed yet"}</p></div>
                  <button onClick={() => deploy(p)} disabled={busy === "deploy"} className="shrink-0 bg-[#D9FF4A] text-black text-xs font-bold px-3.5 py-2 rounded-full disabled:opacity-50 flex items-center gap-1"><Rocket className="w-3.5 h-3.5" /> {p.deployed ? "Redeploy" : "Deploy"}</button>
                </div>
              ))}
            </div>
            <div className="mt-4 bg-black rounded-xl p-4 font-mono2 text-xs leading-relaxed text-[#A8E063] min-h-[150px]">
              {deployLogs.length ? deployLogs.map((l, i) => <p key={i} className={i === 0 ? "text-white" : ""}>{l}</p>) : <p className="text-white/40">// Pick a project above and hit Deploy —<br />// real build logs will stream here.</p>}
            </div>
          </div>
        </div>
      </section>

      {/* SUBMIT */}
      <section id="submit" className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <p className="text-xs font-bold tracking-[0.2em] text-[#D9FF4A]">FOR BUILDERS</p>
            <h2 className="font-display font-bold text-4xl tracking-tight mt-3">Submit your project.<br />Get verified today.</h2>
            <p className="text-[#A9BBA6] mt-4 leading-relaxed">60 seconds. Celina AI verifies instantly, Celo proves it forever, donors can fund you in cUSD, and PrimeCloud puts you live. Tips: name the place, the people, a number, and a local partner.</p>
            <div className="mt-6 space-y-3 text-sm">{["Concrete + quantified claims score 80+", "GPS / meter / tracked measurement adds points", "Score ≥ 62 mints your Proof-of-Impact on Celo"].map(t => <p key={t} className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#35D07F] shrink-0 mt-0.5" /> {t}</p>)}</div>
          </div>
          <form onSubmit={submitProject} className="lg:col-span-3 bg-white text-[#101812] rounded-[24px] p-5 sm:p-7 grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2"><label className="text-sm font-bold">Project title *</label><input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="e.g. Solar Water Pumps — Baringo" className="w-full mt-1.5 border border-black/20 rounded-xl px-4 py-3 text-sm outline-none focus:border-black" /></div>
            <div><label className="text-sm font-bold">Team name</label><input value={form.teamName} onChange={e => setForm({ ...form, teamName: e.target.value })} placeholder="e.g. Jua Kali Labs" className="w-full mt-1.5 border border-black/20 rounded-xl px-4 py-3 text-sm outline-none focus:border-black" /></div>
            <div><label className="text-sm font-bold">Your name</label><input value={form.builder} onChange={e => setForm({ ...form, builder: e.target.value })} placeholder="e.g. Amina Odhiambo" className="w-full mt-1.5 border border-black/20 rounded-xl px-4 py-3 text-sm outline-none focus:border-black" /></div>
            <div><label className="text-sm font-bold">Category</label><select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="w-full mt-1.5 border border-black/20 rounded-xl px-4 py-3 text-sm bg-white">{CATS.slice(1).map(c => <option key={c}>{c}</option>)}</select></div>
            <div><label className="text-sm font-bold">Location</label><input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} className="w-full mt-1.5 border border-black/20 rounded-xl px-4 py-3 text-sm outline-none focus:border-black" /></div>
            <div><label className="text-sm font-bold">Funding goal (cUSD)</label><input type="number" min={100} value={form.fundingGoal} onChange={e => setForm({ ...form, fundingGoal: Number(e.target.value) })} className="w-full mt-1.5 border border-black/20 rounded-xl px-4 py-3 text-sm outline-none focus:border-black" /></div>
            <div><label className="text-sm font-bold">People reached</label><input type="number" min={0} value={form.beneficiaries} onChange={e => setForm({ ...form, beneficiaries: Number(e.target.value) })} className="w-full mt-1.5 border border-black/20 rounded-xl px-4 py-3 text-sm outline-none focus:border-black" /></div>
            <div className="sm:col-span-2"><label className="text-sm font-bold">What did you build? (Celina AI reads this) *</label><textarea required minLength={40} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={4} placeholder="What, where, for whom, how many, how do you measure it, who is your local partner…" className="w-full mt-1.5 border border-black/20 rounded-xl px-4 py-3 text-sm outline-none focus:border-black leading-relaxed" /><p className="text-xs text-black/40 mt-1">{form.description.length} chars · longer + numbers = higher Celina score</p></div>
            <button disabled={busy === "submit"} className="sm:col-span-2 bg-[#101812] text-white font-bold py-4 rounded-full disabled:opacity-60 flex items-center justify-center gap-2">{busy === "submit" ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />} Verify with Celina &amp; publish</button>
          </form>
        </div>
      </section>

      {/* JUDGES */}
      <section id="judges" className="bg-[#F3EFE3] text-[#101812] rounded-t-[36px] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-bold tracking-[0.2em] text-[#5B7050] flex items-center gap-2"><BookOpen className="w-4 h-4" /> TEAM README · FOR JUDGES</p>
          <h2 className="font-display font-bold text-4xl tracking-tight mt-2">Try it in 60 seconds.</h2>
          <div className="grid md:grid-cols-3 gap-4 mt-8">
            {[["1 · See it work", "Scroll to Explore. Every card shows a Celina score, AI summary and Celo tx. Click one → fund it with cUSD → watch the bar move."], ["2 · Test the AI", "In 'Ask Celina AI', paste a vague claim, then a specific one with numbers. The verdict, score and risks change — a passing claim mints a Celo proof."], ["3 · Ship it", "In the PrimeCloud console, hit Deploy on any project. Build logs stream and a live *.primecloud.cloud URL is issued from this repo's Dockerfile."]].map(([t, d]) => (
              <div key={t} className="bg-white rounded-3xl border border-black/10 p-6"><h3 className="font-display font-bold text-lg">{t}</h3><p className="text-sm text-black/60 mt-2 leading-relaxed">{d}</p></div>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <div className="bg-[#101812] text-white rounded-3xl p-6">
              <h3 className="font-display font-bold">How each partner is really used</h3>
              <div className="mt-4 space-y-4 text-sm leading-relaxed">
                <p><b className="text-[#7CE7AC]">Celina (AI &amp; Web3) —</b> <span className="text-white/70">POST to usecelina.xyz/api on every submission &amp; playground check (src/lib/celina.ts, src/app/api/celina/verify). Score ≥62 mints a Proof-of-Impact: wallet + tx hash + block in Postgres, Celoscan link in the UI. Funding is cUSD on Celo. Sandbox fallback uses the same response contract so the demo works offline.</span></p>
                <p><b className="text-[#FCFF52]">PrimeCloud (Cloud) —</b> <span className="text-white/70">Dockerfile at repo root deploys this exact app on primecloud.cloud. The deploy API (…/projects/[id]/deploy) creates a PrimeCloud service per project and returns build logs, region &amp; live URL.</span></p>
              </div>
            </div>
            <div className="bg-white rounded-3xl border border-black/10 p-6">
              <h3 className="font-display font-bold">Setup (from the repo README)</h3>
              <div className="mt-4 bg-[#101812] text-[#A8E063] rounded-2xl p-4 font-mono2 text-xs leading-relaxed overflow-x-auto">
                <p>git clone &lt;repo&gt; · cd teams/imara</p><p>cp .env.example .env   # DATABASE_URL, optional CELINA_API_KEY</p><p>npm install &amp;&amp; npx drizzle-kit push</p><p>npm run dev   # → localhost:3000</p><p className="text-white/40 mt-2"># or on PrimeCloud:</p><p>primecloud deploy --dockerfile ./Dockerfile</p>
              </div>
              <p className="text-sm text-black/55 mt-4 leading-relaxed"><b>Stack:</b> Next.js · Postgres + Drizzle · Celina AI · Celo (cUSD) · PrimeCloud. MIT licensed. <b>Team Imara</b> — Salamander Tech Hub, Wajenzi Hack 2.0. Build. Burn. Evolve.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-wrap gap-4 items-center justify-between text-sm text-[#7E937F]">
        <p className="flex items-center gap-2"><span className="w-7 h-7 rounded-lg bg-[#D9FF4A] text-black grid place-items-center font-display font-bold">I</span> IMARA © 2026 · MIT · Salamander Tech Hub</p>
        <p className="font-mono2 text-xs">Celina usecelina.xyz/api · Celo / cUSD · PrimeCloud primecloud.cloud</p>
      </footer>

      {/* DETAIL MODAL */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm overflow-y-auto p-3 sm:p-6" onClick={() => setSelected(null)}>
          <div className="max-w-3xl mx-auto bg-[#F7F4EA] text-[#101812] rounded-[26px] overflow-hidden my-4" onClick={e => e.stopPropagation()}>
            <div className="relative h-[240px]"><img src={selected.imageUrl} alt={selected.title} className="w-full h-full object-cover" />
              <button onClick={() => setSelected(null)} className="absolute top-4 right-4 w-9 h-9 bg-black/70 text-white rounded-full grid place-items-center"><X className="w-4 h-4" /></button>
              <span className="absolute bottom-4 left-5 bg-[#35D07F] text-[#06230F] font-bold text-sm px-3 py-1.5 rounded-full">{selected.aiVerdict} · Celina {selected.impactScore}/100</span>
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="font-display font-bold text-3xl leading-tight">{selected.title}</h3>
              <p className="text-black/55 mt-1.5 flex items-center gap-1.5 text-sm"><MapPin className="w-4 h-4" /> {selected.location} · {selected.teamName} · by {selected.builder}</p>
              <p className="mt-4 leading-relaxed text-black/75">{selected.description}</p>
              <div className="grid sm:grid-cols-2 gap-4 mt-6">
                <div className="bg-white rounded-2xl border border-black/10 p-5">
                  <p className="font-bold flex items-center gap-2 text-sm"><Sparkles className="w-4 h-4 text-[#2E9E5B]" /> Celina AI report</p>
                  <p className="text-sm text-black/65 mt-2 leading-relaxed">{selected.aiSummary}</p>
                  <p className="text-sm text-[#9A7B00] mt-2">⚠ {selected.risks}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">{String(selected.tags || "").split(",").map((t: string) => t.trim() && <span key={t} className="text-[11px] bg-black/5 px-2.5 py-1 rounded-full">{t.trim()}</span>)}</div>
                </div>
                <div className="bg-[#101812] text-white rounded-2xl p-5">
                  <p className="font-bold flex items-center gap-2 text-sm"><ShieldCheck className="w-4 h-4 text-[#35D07F]" /> Proof-of-Impact · Celo</p>
                  <div className="font-mono2 text-xs mt-3 space-y-2 text-white/70 break-all">
                    <p>Wallet&nbsp;&nbsp;{selected.walletAddress}</p><p>Tx&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{selected.celoTxHash || "— (not yet verified)"}</p><p>Block&nbsp;&nbsp;&nbsp;{selected.celoBlock?.toLocaleString() || "—"}</p>
                  </div>
                  {selected.celoTxHash && <a href={`https://celoscan.io/tx/${selected.celoTxHash}`} target="_blank" className="inline-flex items-center gap-1.5 text-sm text-[#7CE7AC] mt-3 hover:underline"><Link2 className="w-4 h-4" /> View on Celoscan</a>}
                  {selected.deployed && <p className="mt-4 text-sm bg-[#FCFF52] text-black font-semibold rounded-xl px-3 py-2 break-all">● Live: {selected.deployUrl}</p>}
                </div>
              </div>
              {/* Fund */}
              <div className="bg-white rounded-2xl border border-black/10 p-5 mt-4">
                <div className="flex justify-between text-sm font-semibold"><span>{money(selected.fundingRaised)} cUSD raised of {money(selected.fundingGoal)}</span><span>{Math.min(100, Math.round(selected.fundingRaised / Math.max(1, selected.fundingGoal) * 100))}%</span></div>
                <div className="h-2.5 bg-black/10 rounded-full mt-2 overflow-hidden"><div className="h-full bg-[#35D07F]" style={{ width: `${Math.min(100, (selected.fundingRaised / Math.max(1, selected.fundingGoal)) * 100)}%` }} /></div>
                <div className="grid sm:grid-cols-[1fr_120px_auto] gap-2.5 mt-4">
                  <input value={donor} onChange={e => setDonor(e.target.value)} placeholder="Your name (shown on-chain)" className="border border-black/20 rounded-xl px-4 py-3 text-sm outline-none focus:border-black" />
                  <input type="number" min={1} value={fundAmt} onChange={e => setFundAmt(Number(e.target.value))} className="border border-black/20 rounded-xl px-4 py-3 text-sm outline-none focus:border-black" />
                  <button onClick={fund} disabled={busy === "fund"} className="bg-[#35D07F] text-[#06230F] font-bold px-5 py-3 rounded-xl disabled:opacity-50 flex items-center gap-1.5 justify-center"><HeartHandshake className="w-4 h-4" /> Fund cUSD</button>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  <button onClick={() => deploy(selected)} disabled={busy === "deploy"} className="bg-[#101812] text-white text-sm font-bold px-5 py-3 rounded-full disabled:opacity-50 flex items-center gap-1.5"><Rocket className="w-4 h-4" /> {selected.deployed ? "Redeploy on PrimeCloud" : "Deploy on PrimeCloud"}</button>
                  <span className="text-xs text-black/45 self-center flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {selected.beneficiaries.toLocaleString()} people reached · {selected.deployRegion || "Not deployed yet"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] bg-white text-black font-semibold text-sm px-5 py-3.5 rounded-full shadow-2xl flex items-center gap-2 max-w-[92vw]"><CheckCircle2 className="w-4 h-4 text-[#2E9E5B] shrink-0" /> <span className="truncate">{toast}</span></div>}
      <style>{`.line-clamp-2{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}`}</style>
    </main>
  );
}
