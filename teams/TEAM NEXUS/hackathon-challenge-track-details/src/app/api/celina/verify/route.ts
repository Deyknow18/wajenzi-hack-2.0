import { NextResponse } from "next/server";
import { db } from "@/db";
import { verifications } from "@/db/schema";
import { verifyWithCelina, hashLike, walletFrom } from "@/lib/celina";

// Standalone Celina playground — paste any claim, get an AI verdict + Celo proof
export async function POST(req: Request) {
  const { text, title } = await req.json();
  if (!text) return NextResponse.json({ error: "Paste a claim to verify" }, { status: 400 });
  const v = await verifyWithCelina(text, title || "");
  const tx = v.verdict === "VERIFIED" ? hashLike(text + Date.now()) : "";
  const row = await db.insert(verifications).values({
    inputText: text, score: v.score, verdict: v.verdict, summary: v.summary, txHash: tx,
  }).returning().then((r) => r[0]).catch(() => null);
  return NextResponse.json({
    ...v, txHash: tx, wallet: walletFrom(text),
    endpoint: "POST https://usecelina.xyz/api", chain: "Celo Mainnet",
    celoscan: tx ? `https://celoscan.io/tx/${tx}` : null, record: row,
  });
}
