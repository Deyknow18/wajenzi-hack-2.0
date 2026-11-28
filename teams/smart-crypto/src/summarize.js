// AI summarizer: Claude turns the facts and verdict into 2-3 plain sentences.
// It never sees an API key or decides the verdict. If it is off, slow (over
// LLM_TIMEOUT_MS) or fails, the template sentence is used, so the demo never breaks.

import Anthropic from "@anthropic-ai/sdk";

export const modelName = () => process.env.LLM_MODEL || "claude-opus-5-5";
const MODEL = modelName;
const TIMEOUT_MS = () => Number(process.env.LLM_TIMEOUT_MS) || 5000;
// Server-side refusal fallback is available on these models (not on Haiku).
const FALLBACK_MODELS = new Set(["claude-opus-5-5", "claude-opus-5", "claude-fable-5-2", "claude-fable-5-1", "claude-sonnet-5-5"]);

const LANGUAGE_NAMES = { en: "English", sw: "Swahili (Kiswahili)" };

const SYSTEM = `You explain Celo blockchain lookups to people who are not technical, often on a phone, before they send money.
Write 2 or 3 short, plain sentences. Say "wallet" and "transaction", not jargon such as "EOA", "nonce" or "ERC-20".
Use only the facts you are given. Do not guess who owns an address, do not promise that anything is safe, and do not change the verdict.
Reply with the sentences only: no heading, no list, no markdown.`;

let client = null;

/** Claude is used only when ANTHROPIC_API_KEY is set. */
export const aiEnabled = () => Boolean(process.env.ANTHROPIC_API_KEY) && process.env.LLM_DISABLED !== "true";

/**
 * kind: "wallet" | "tx". payload: the facts to explain. fallback: template text.
 * Returns { summary, source: "ai" | "template" }.
 */
export async function summarize({ kind, payload, lang, fallback }) {
  if (!aiEnabled()) return { summary: fallback, source: "template" };
  client ??= new Anthropic();

  const task =
    kind === "wallet"
      ? "Explain this wallet check result. Start with what the verdict means for someone about to send money to this address."
      : "Rewrite this transaction description in plain language: who sent what to whom, and whether it went through.";
  const prompt = `${task}\nWrite in ${LANGUAGE_NAMES[lang] ?? "English"}.\n\n${JSON.stringify(payload, null, 2)}`;

  const model = MODEL();
  const request = {
    model,
    max_tokens: 1024,
    output_config: { effort: "low" }, // short, simple writing: low effort keeps it fast
    system: SYSTEM,
    messages: [{ role: "user", content: prompt }],
  };
  const options = { timeout: TIMEOUT_MS(), maxRetries: 0 };

  try {
    const response = FALLBACK_MODELS.has(model)
      ? await client.beta.messages.create(
          { ...request, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" },
          options,
        )
      : await client.messages.create(request, options);

    if (response.stop_reason === "refusal") {
      console.warn(`[summarize] refused (${response.stop_details?.category ?? "no category"}); using template`);
      return { summary: fallback, source: "template" };
    }
    const text = response.content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("")
      .trim();
    return text ? { summary: text, source: "ai" } : { summary: fallback, source: "template" };
  } catch (error) {
    console.warn(`[summarize] ${describeError(error)}; using template`);
    return { summary: fallback, source: "template" };
  }
}

function describeError(error) {
  if (error instanceof Anthropic.APIConnectionTimeoutError) return `timed out after ${TIMEOUT_MS()}ms`;
  if (error instanceof Anthropic.AuthenticationError) return "invalid ANTHROPIC_API_KEY";
  if (error instanceof Anthropic.RateLimitError) return "rate limited";
  if (error instanceof Anthropic.BadRequestError) return `bad request: ${error.message}`;
  if (error instanceof Anthropic.APIError) return `API error ${error.status}: ${error.message}`;
  if (error instanceof Anthropic.APIConnectionError) return "could not reach the Claude API";
  return `unexpected error: ${error?.message ?? error}`;
}
