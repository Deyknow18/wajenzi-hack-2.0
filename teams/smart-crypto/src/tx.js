// Transaction explainer: get_transaction (1 credit), then work out what moved.
//
// Celina's get_transaction returns the transaction with its status, but not the
// receipt logs: { hash, from, to, value, input, blockNumber, status, ... }.
// So we decode the call itself. A direct token payment is a call to the token
// contract's transfer(to, amount) or transferFrom(from, to, amount), and a CELO
// payment is the transaction's value. Anything else is reported as a contract call.
//
// get_token_info takes a token *symbol* (CELO, USDm, ...), not a contract
// address, so we look up the registry tokens once, keep them until restart,
// and match calls by contract address.

import { callTool } from "./celina.js";
import { displayAmount, formatUnits, toBigInt } from "./format.js";

const TRANSFER = "0xa9059cbb"; // transfer(address,uint256)
const TRANSFER_FROM = "0x23b872dd"; // transferFrom(address,address,uint256)
// keccak256("Transfer(address,address,uint256)"), for receipts that include logs
export const TRANSFER_TOPIC = "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef";
// get_token_info reports CELO's address as "native"; this is its ERC-20 contract on Celo mainnet.
const CELO_TOKEN = "0x471ece3750da237f93b8e339c536989b8978a438";
const DEFAULT_SYMBOLS = ["CELO", "USDm", "KESm", "USDC", "USDT", "USAT"];

const tokenSymbols = () => {
  const fromEnv = (process.env.TOKEN_SYMBOLS ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  return fromEnv.length ? fromEnv : DEFAULT_SYMBOLS;
};

export async function explainTransaction(hash) {
  const { data, cached, fetchedAt } = await callTool(
    "get_transaction",
    { hash: hash.toLowerCase() },
    { ttlMs: (d) => (d?.blockNumber ?? d?.transaction?.blockNumber ? Infinity : 15_000) }, // confirmed txs never change
  );

  const tx = data?.transaction ?? data ?? {};
  const logs = data?.receipt?.logs ?? data?.logs;
  const blockNumber = tx.blockNumber ?? data?.receipt?.blockNumber;
  const status = blockNumber === null || blockNumber === undefined ? "pending" : txStatus(data?.receipt?.status ?? tx.status);
  const from = lower(tx.from);
  const to = lower(tx.to);

  const decoded = Array.isArray(logs) ? decodeTransfers(logs) : [decodeTokenCall(tx)].filter(Boolean);
  const registry = decoded.some((t) => t.kind === "erc20") ? await loadTokenRegistry() : new Map();
  const transfers = decoded.map((t) => describeTransfer(t, registry));

  // Native CELO sent as the transaction's value.
  const value = toBigInt(tx.value) ?? 0n;
  if (value > 0n && from && to) {
    const duplicate = transfers.some((t) => t.symbol === "CELO" && t.from === from && t.to === to && t.raw === value.toString());
    if (!duplicate) {
      transfers.unshift({ kind: "native", from, to, token: null, symbol: "CELO", amount: displayAmount(formatUnits(value, 18)), raw: value.toString() });
    }
  }

  // Called a contract, but not a payment we can read (a swap, a claim, ...).
  const input = String(tx.input ?? "0x");
  const contractCall = transfers.length === 0 && input.length > 2 && to ? to : null;

  return { status, block: blockNumber === undefined || blockNumber === null ? "" : String(blockNumber), from, to, transfers, contractCall, cached, checkedAt: fetchedAt };
}

/** Decode a direct ERC-20 transfer/transferFrom call from the transaction input. */
export function decodeTokenCall(tx) {
  const input = String(tx?.input ?? "").toLowerCase();
  const selector = input.slice(0, 10);
  const words = input.slice(10).match(/.{64}/g) ?? [];
  const token = lower(tx?.to);
  if (!token) return null;
  if (selector === TRANSFER && words.length >= 2) {
    return { kind: "erc20", token, from: lower(tx.from), to: wordToAddress(words[0]), raw: BigInt(`0x${words[1]}`).toString() };
  }
  if (selector === TRANSFER_FROM && words.length >= 3) {
    return { kind: "erc20", token, from: wordToAddress(words[0]), to: wordToAddress(words[1]), raw: BigInt(`0x${words[2]}`).toString() };
  }
  return null;
}

/** Find Transfer events in receipt logs. 3 topics = ERC-20 (amount in data), 4 topics = ERC-721. */
export function decodeTransfers(logs) {
  const out = [];
  for (const log of Array.isArray(logs) ? logs : []) {
    const topics = Array.isArray(log?.topics) ? log.topics : [];
    if (topics.length < 3 || String(topics[0]).toLowerCase() !== TRANSFER_TOPIC) continue;
    const base = { token: lower(log.address), from: wordToAddress(topics[1]), to: wordToAddress(topics[2]) };
    if (topics.length === 4) out.push({ ...base, kind: "nft", tokenId: (toBigInt(topics[3]) ?? 0n).toString() });
    else out.push({ ...base, kind: "erc20", raw: (toBigInt(log.data) ?? 0n).toString() });
  }
  return out;
}

/** "success" | "failed" | "unknown". Accepts viem-style strings and raw RPC 1/0. */
export function txStatus(s) {
  if (s === "success" || s === 1 || s === "0x1" || s === "1" || s === true) return "success";
  if (s === "reverted" || s === "failed" || s === 0 || s === "0x0" || s === "0" || s === false) return "failed";
  return "unknown";
}

export function wordToAddress(word) {
  return `0x${String(word).slice(-40).toLowerCase()}`;
}

const lower = (a) => (a ? String(a).toLowerCase() : null);

function describeTransfer(t, registry) {
  if (t.kind === "nft") return { kind: "nft", from: t.from, to: t.to, token: t.token, tokenId: t.tokenId };
  const info = registry.get(t.token);
  if (info && Number.isInteger(info.decimals)) {
    return { kind: "token", from: t.from, to: t.to, token: t.token, symbol: info.symbol, amount: displayAmount(formatUnits(t.raw, info.decimals)), raw: t.raw };
  }
  // Not a registry token: we don't know its decimals, so show the raw integer.
  return { kind: "token", from: t.from, to: t.to, token: t.token, symbol: null, amount: t.raw, raw: t.raw, rawUnits: true };
}

// ---------------------------------------------------------------- token registry

let registryPromise = null;

/** Map of lowercased contract address -> { symbol, decimals }. One credit per symbol, once per restart. */
export function loadTokenRegistry() {
  registryPromise ??= (async () => {
    const results = await Promise.allSettled(
      tokenSymbols().map((token) => callTool("get_token_info", { token }, { ttlMs: Infinity })),
    );
    const map = new Map();
    for (const r of results) {
      if (r.status !== "fulfilled") continue;
      const d = r.value.data;
      const entry = { symbol: String(d?.symbol), decimals: Number(d?.decimals) };
      const address = String(d?.address ?? "").toLowerCase();
      if (address === "native" && entry.symbol === "CELO") map.set(CELO_TOKEN, entry);
      else if (/^0x[0-9a-f]{40}$/.test(address)) map.set(address, entry);
    }
    if (map.size === 0) registryPromise = null; // nothing loaded: try again next time
    return map;
  })();
  return registryPromise;
}

/** For tests. */
export function resetTokenRegistry() {
  registryPromise = null;
}
