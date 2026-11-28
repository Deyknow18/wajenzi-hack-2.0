import { pgTable, text, integer, timestamp, serial, boolean, jsonb } from "drizzle-orm/pg-core";

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull().default("Energy"),
  location: text("location").notNull(),
  teamName: text("team_name").notNull(),
  builder: text("builder").notNull().default("Anonymous Builder"),
  imageUrl: text("image_url").notNull().default("/images/hero-community.jpg"),
  walletAddress: text("wallet_address").notNull(),
  impactScore: integer("impact_score").notNull().default(0),
  aiSummary: text("ai_summary").notNull().default(""),
  aiVerdict: text("ai_verdict").notNull().default("PENDING"),
  tags: text("tags").notNull().default(""),
  risks: text("risks").notNull().default(""),
  celoTxHash: text("celo_tx_hash").notNull().default(""),
  celoBlock: integer("celo_block").notNull().default(0),
  status: text("status").notNull().default("verified"), // verified | pending | funded | deployed
  fundingGoal: integer("funding_goal").notNull().default(5000),
  fundingRaised: integer("funding_raised").notNull().default(0),
  beneficiaries: integer("beneficiaries").notNull().default(0),
  deployed: boolean("deployed").notNull().default(false),
  deployUrl: text("deploy_url").notNull().default(""),
  deployRegion: text("deploy_region").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const fundings = pgTable("fundings", {
  id: serial("id").primaryKey(),
  projectId: integer("project_id").notNull(),
  donor: text("donor").notNull(),
  amount: integer("amount").notNull(),
  currency: text("currency").notNull().default("cUSD"),
  txHash: text("tx_hash").notNull(),
  message: text("message").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const verifications = pgTable("verifications", {
  id: serial("id").primaryKey(),
  projectId: integer("project_id").notNull().default(0),
  inputText: text("input_text").notNull(),
  score: integer("score").notNull(),
  verdict: text("verdict").notNull(),
  summary: text("summary").notNull(),
  model: text("model").notNull().default("celina-ai-v1 / usecelina.xyz/api"),
  txHash: text("tx_hash").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const deployments = pgTable("deployments", {
  id: serial("id").primaryKey(),
  projectId: integer("project_id").notNull(),
  serviceName: text("service_name").notNull(),
  dockerImage: text("docker_image").notNull().default("imara/app:latest"),
  status: text("status").notNull().default("live"), // building | live | failed
  region: text("region").notNull().default("eu-west / PrimeCloud"),
  url: text("url").notNull(),
  logs: jsonb("logs").$type<string[]>().notNull().default([]),
  cpu: text("cpu").notNull().default("0.5 vCPU"),
  memory: text("memory").notNull().default("512 MB"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
