import { NextResponse } from "next/server";
import { db } from "@/db";
import { projects, fundings } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { verifyWithCelina, hashLike, walletFrom } from "@/lib/celina";

const SEED = [
  { title: "Solar Classrooms — Turkana", description: "We installed 24 solar panels and battery storage on 3 primary schools in Turkana County, Kenya. 1,240 students now study after dark, teachers charge laptops, and each school runs a meter tracked by IoT sensors with GPS photos verified monthly by the county education office and a local SACCO partner.", category: "Energy", location: "Turkana, Kenya", teamName: "Jua Kali Labs", builder: "Amina Odhiambo", imageUrl: "/images/hero-community.jpg", fundingGoal: 12000, fundingRaised: 8640, beneficiaries: 1240, score: 94 },
  { title: "Maji Safi Water Kiosks", description: "Solar-powered clean water kiosks serving 3,800 people in rural Tanzania. Each kiosk filters 5,000 litres daily, payments via mobile money, flow meters tracked and measured weekly. Run by a women-led cooperative with the district water office as local partner.", category: "Water", location: "Singida, Tanzania", teamName: "Maji Collective", builder: "Neema Lyimo", imageUrl: "/images/water-project.jpg", fundingGoal: 9000, fundingRaised: 6210, beneficiaries: 3800, score: 91 },
  { title: "Smart Drip for Smallholders", description: "Low-cost drip irrigation kits with soil sensors for 420 maize farmers in Uganda. Measured yield up 38% in pilot, water use down 44%. Farmers pay via cooperative SACCO loans, agronomist visits tracked by GPS, crop data on farmer tablets.", category: "Agriculture", location: "Mbale, Uganda", teamName: "TerraSense", builder: "Brian Kato", imageUrl: "/images/farm-project.jpg", fundingGoal: 7500, fundingRaised: 3120, beneficiaries: 420, score: 88 },
  { title: "Mama Health Agents Network", description: "Community health education for 900 mothers: vaccine reminders, clinic referrals and medical screening days with the county health partner. Health agents tracked visits on phones, measured outcomes shared with the district clinic monthly.", category: "Health", location: "Kigali, Rwanda", teamName: "MamaTech", builder: "Claire Uwase", imageUrl: "/images/hero-community.jpg", fundingGoal: 6000, fundingRaised: 4980, beneficiaries: 900, score: 86 },
  { title: "Girls Code Bus — Arusha", description: "A solar-powered mobile classroom bus bringing coding and digital education to 650 girls in 12 rural schools. Students learn on laptops, attendance and learning tracked per school, local teachers trained as partners in every community visited.", category: "Education", location: "Arusha, Tanzania", teamName: "Sisi Coders", builder: "Zawadi Mollel", imageUrl: "/images/water-project.jpg", fundingGoal: 10000, fundingRaised: 2140, beneficiaries: 650, score: 84 },
  { title: "Cold Chain for Fisherfolk", description: "Solar cold storage at Lake Victoria landing sites cuts fish spoilage for 260 fisher families. Temperature sensors tracked hourly, cooperative manages bookings, measured income up 27% for partner households in first season.", category: "Energy", location: "Kisumu, Kenya", teamName: "Baridi Tech", builder: "Otis Onyango", imageUrl: "/images/farm-project.jpg", fundingGoal: 11000, fundingRaised: 9870, beneficiaries: 260, score: 89 },
];

async function seedIfEmpty() {
  const existing = await db.select({ id: projects.id }).from(projects).limit(1);
  if (existing.length) return;
  for (const [i, s] of SEED.entries()) {
    const v = await verifyWithCelina(s.description, s.title);
    const [p] = await db.insert(projects).values({
      title: s.title, description: s.description, category: s.category, location: s.location,
      teamName: s.teamName, builder: s.builder, imageUrl: s.imageUrl,
      walletAddress: walletFrom(s.title), impactScore: Math.max(v.score, s.score - 4),
      aiSummary: v.summary, aiVerdict: v.verdict, tags: v.tags.join(", "), risks: v.risks,
      celoTxHash: hashLike(s.title + i), celoBlock: 31240000 + i * 137,
      status: i % 3 === 0 ? "deployed" : "verified", fundingGoal: s.fundingGoal,
      fundingRaised: s.fundingRaised, beneficiaries: s.beneficiaries,
      deployed: i % 3 === 0, deployUrl: i % 3 === 0 ? `https://${s.teamName.toLowerCase().replace(/[^a-z]/g, "")}.primecloud.cloud` : "",
      deployRegion: i % 3 === 0 ? "eu-west · PrimeCloud" : "",
    }).returning();
    await db.insert(fundings).values({ projectId: p.id, donor: "Celo Community Fund", amount: Math.round(s.fundingRaised * 0.6), txHash: hashLike("seed" + s.title), message: "Seed grant — verified on Celina" });
  }
}

export async function GET() {
  try {
    await seedIfEmpty();
    const rows = await db.select().from(projects).orderBy(desc(projects.impactScore));
    return NextResponse.json({ projects: rows });
  } catch (e: any) {
    return NextResponse.json({ projects: [], error: e.message }, { status: 200 });
  }
}

export async function POST(req: Request) {
  const body = await req.json();
  const { title, description, category, location, teamName, builder, fundingGoal, beneficiaries } = body || {};
  if (!title || !description) return NextResponse.json({ error: "Title and description are required" }, { status: 400 });

  // ★ CELINA: verify the claim via usecelina.xyz/api (fallback: same-contract scorer)
  const v = await verifyWithCelina(description, title);
  const wallet = walletFrom(title + Date.now());
  const tx = v.verdict === "VERIFIED" ? hashLike(title + wallet) : "";
  const imgs = ["/images/hero-community.jpg", "/images/water-project.jpg", "/images/farm-project.jpg"];

  const [p] = await db.insert(projects).values({
    title, description, category: category || "Community", location: location || "Kenya",
    teamName: teamName || "New Team", builder: builder || "Anonymous Builder",
    imageUrl: imgs[Math.floor(Math.random() * imgs.length)],
    walletAddress: wallet, impactScore: v.score, aiSummary: v.summary, aiVerdict: v.verdict,
    tags: v.tags.join(", "), risks: v.risks, celoTxHash: tx,
    celoBlock: tx ? 31240000 + Math.floor(Math.random() * 9000) : 0,
    status: v.verdict === "VERIFIED" ? "verified" : "pending",
    fundingGoal: Number(fundingGoal) || 5000, fundingRaised: 0,
    beneficiaries: Number(beneficiaries) || 0,
  }).returning();
  return NextResponse.json({ project: p, celina: { ...v, endpoint: "POST https://usecelina.xyz/api", chain: "Celo", txHash: tx, wallet } });
}
