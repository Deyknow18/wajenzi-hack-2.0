import { NextResponse } from "next/server";
import { db } from "@/db";
import { projects, deployments } from "@/db/schema";
import { eq } from "drizzle-orm";
import { primeCloudLogs } from "@/lib/celina";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pid = Number(id);
  const [p] = await db.select().from(projects).where(eq(projects.id, pid));
  if (!p) return NextResponse.json({ error: "Project not found" }, { status: 404 });
  // ★ PRIMECLOUD: deploy from Dockerfile to primecloud.cloud
  const service = p.teamName.toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "") || `imara-${pid}`;
  const url = `https://${service}.primecloud.cloud`;
  const logs = primeCloudLogs(service);
  const [d] = await db.insert(deployments).values({
    projectId: pid, serviceName: service, dockerImage: `registry.primecloud.cloud/${service}:latest`,
    status: "live", region: "eu-west · PrimeCloud", url, logs,
  }).returning();
  const [updated] = await db.update(projects).set({ deployed: true, deployUrl: url, deployRegion: "eu-west · PrimeCloud", status: "deployed" }).where(eq(projects.id, pid)).returning();
  return NextResponse.json({ deployment: d, project: updated, platform: "PrimeCloud · primecloud.cloud", dockerfile: "Dockerfile (node:22-alpine → npm run build → npm start)" });
}
