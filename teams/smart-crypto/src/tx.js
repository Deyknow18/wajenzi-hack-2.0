// Transaction explainer: get_transaction (1 credit), then decode ERC-20
// Transfer events from the receipt logs.
//
// get_token_info takes a token *symbol* (CELO, USDm, ...), not a contract
// address, so we look up the registry tokens once, keep them until restart,
// and match transfer logs by contract address.

import { callTool } from "./celina.js";
import { displayAmount, formatUnits, toBigInt } from "./format.js";

// keccak256("Transfer(address,address,uint256)")
export const TRANSFER_TOPIC = "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef";
const DEFAULT_SYMBOLS = ["CELO", "USDm", "USDC", "USDT", "USAT"];

const tokenSymbols = () => {
  const fromEnv = (process.env.TOKEN_SYMBOLS ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  return fromEnv.length ? fromEnv : DEFAULT_SYMBOLS;
};

export async function explainTransaction(hash) {
  const { data, cached, fetchedAt } = await callTool(
    "get_transaction",
    { hash: hash.toLowerCase() },
    { ttlMs: (d) => (d?.receipt?.blockNumber ? Infinity : 15_000) }, // confirmed txs never change
  );

  const tx = data?.transaction ?? data?.tx ?? {};
  const receipt = data?.receipt ?? null;
  const status = receiptStatus(receipt);
  const block = String(receipt?.blockNumber ?? tx.blockNumber ?? "");

  const decoded = decodeTransfers(receipt?.logs);
  const registry = decoded.some((t) => t.kind === "erc20") ? await loadTokenRegistry() : new Map();
  const transfers = decoded.map((t) => describeTransfer(t, registry));

  // Native CELO sent as the transaction's value. Skip it if a matching CELO Transfer log already covers it.
  const value = toBigInt(tx.value) ?? 0n;
  if (value > 0n && tx.from && tx.to) {
    const from = String(tx.from).toLowerCase();
    const to = String(tx.to).toLowerCase();
    const duplicate = transfers.some(
      (t) => t.symbol === "CELO" && t.from === from && t.to === to && t.raw === value.toString(),
    );
    if (!duplicate) {
      transfers.unshift({
        kind: "native",
        from,
        to,
        token: null,
        symbol: "CELO",
        amount: displayAmount(formatUnits(value, 18)),
        raw: value.toString(),
      });
    }
  }

  return {
    status,
    block,
    from: tx.from ? String(tx.from).toLowerCase() : null,
    to: tx.to ? String(tx.to).toLowerCase() : null,
    transfers,
    cached,
    checkedAt: fetchedAt,
  };
}

/** Find Transfer events. 3 topics = ERC-20 (amount in data), 4 topics = ERC-721 (token id in topic 3). */
export function decodeTransfers(logs) {
  const out = [];
  for (const log of Array.isArray(logs) ? logs : []) {
    const topics = Array.isArray(log?.topics) ? log.topics : [];
    if (topics.length < 3 || String(topics[0]).toLowerCase() !== TRANSFER_TOPIC) continue;
    const base = {
      token: String(log.address).toLowerCase(),
      from: topicToAddress(topics[1]),
      to: topicToAddress(topics[2]),
    };
    if (topics.length === 4) {
      out.push({ ...base, kind: "nft", tokenId: (toBigInt(topics[3]) ?? 0n).toString() });
    } else {
      out.push({ ...base, kind: "erc20", raw: (toBigInt(log.data) ?? 0n).toString() });
    }
  }
  return out;
}

export function topicToAddress(topic) {
  return `0x${String(topic).slice(-40).toLowerCase()}`;
}

/** viem-style "success"/"reverted", or 1/0 and "0x1"/"0x0" from raw RPC. No receipt means pending. */
export function receiptStatus(receipt) {
  if (!receipt) return "pending";
  const s = receipt.status;
  if (s === "success" || s === 1 || s === "0x1" || s === "1" || s === true) return "success";
  if (s === "reverted" || s === 0 || s === "0x0" || s === "0" || s === false) return "failed";
  return "unknown";
}

function describeTransfer(t, registry) {
  if (t.kind === "nft") return { kind: "nft", from: t.from, to: t.to, token: t.token, tokenId: t.tokenId };
  const info = registry.get(t.token);
  if (info && Number.isInteger(info.decimals)) {
    return {
      kind: "token",
      from: t.from,
      to: t.to,
      token: t.token,
      symbol: info.symbol,
      amount: displayAmount(formatUnits(t.raw, info.decimals)),
      raw: t.raw,
    };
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
      const address = String(d?.address ?? "").toLowerCase();
      if (address) map.set(address, { symbol: String(d.symbol), decimals: Number(d.decimals) });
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
