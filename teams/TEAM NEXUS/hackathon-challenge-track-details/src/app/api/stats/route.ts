import { NextResponse } from "next/server";
import { db } from "@/db";
import { projects, fundings, deployments } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    const ps = await db.select().from(projects);
    const fs = await db.select().from(fundings).orderBy(desc(fundings.createdAt)).limit(8);
    const ds = await db.select().from(deployments).orderBy(desc(deployments.createdAt)).limit(6);
    return NextResponse.json({
      totalProjects: ps.length,
      verified: ps.filter((p) => p.aiVerdict === "VERIFIED").length,
      totalRaised: ps.reduce((a, p) => a + p.fundingRaised, 0),
      beneficiaries: ps.reduce((a, p) => a + p.beneficiaries, 0),
      deployed: ps.filter((p) => p.deployed).length,
      avgScore: ps.length ? Math.round(ps.reduce((a, p) => a + p.impactScore, 0) / ps.length) : 0,
      recentFunding: fs, deployments: ds,
    });
  } catch (e: any) {
    return NextResponse.json({ totalProjects: 0, verified: 0, totalRaised: 0, beneficiaries: 0, deployed: 0, avgScore: 0, recentFunding: [], deployments: [], error: e.message });
  }
}
