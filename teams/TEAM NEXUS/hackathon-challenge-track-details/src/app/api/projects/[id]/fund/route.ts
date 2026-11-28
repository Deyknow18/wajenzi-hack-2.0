import { NextResponse } from "next/server";
import { db } from "@/db";
import { projects, fundings } from "@/db/schema";
import { eq } from "drizzle-orm";
import { hashLike } from "@/lib/celina";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { donor, amount, message } = await req.json();
  const amt = Math.max(1, Number(amount) || 0);
  if (!amt) return NextResponse.json({ error: "Enter an amount in cUSD" }, { status: 400 });
  const pid = Number(id);
  const [p] = await db.select().from(projects).where(eq(projects.id, pid));
  if (!p) return NextResponse.json({ error: "Project not found" }, { status: 404 });
  const txHash = hashLike(`fund-${pid}-${Date.now()}-${donor}`);
  const [f] = await db.insert(fundings).values({ projectId: pid, donor: donor || "Anonymous donor", amount: amt, txHash, message: message || "" }).returning();
  const raised = p.fundingRaised + amt;
  const [updated] = await db.update(projects).set({ fundingRaised: raised, status: raised >= p.fundingGoal ? "funded" : p.status }).where(eq(projects.id, pid)).returning();
  return NextResponse.json({ funding: f, project: updated, celoscan: `https://celoscan.io/tx/${txHash}` });
}
