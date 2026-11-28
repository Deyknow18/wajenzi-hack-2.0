// Small formatting helpers shared by the wallet check and the transaction explainer.

export const ADDRESS_RE = /^0x[0-9a-fA-F]{40}$/;
export const TX_HASH_RE = /^0x[0-9a-fA-F]{64}$/;

/** Parse a bigint from a decimal string, hex string, number or bigint. Returns null if it can't. */
export function toBigInt(value) {
  if (value === null || value === undefined || value === "") return null;
  try {
    if (typeof value === "bigint") return value;
    if (typeof value === "number") return Number.isInteger(value) ? BigInt(value) : null;
    const s = String(value).trim();
    if (s === "0x") return 0n; // empty log data
    return BigInt(s);
  } catch {
    return null;
  }
}

/** Convert an integer amount in a token's smallest unit into a decimal string, e.g. (20e18, 18) -> "20". */
export function formatUnits(value, decimals = 18) {
  const v = toBigInt(value);
  if (v === null) return null;
  const neg = v < 0n;
  const abs = neg ? -v : v;
  const base = 10n ** BigInt(decimals);
  const whole = abs / base;
  const frac = (abs % base).toString().padStart(decimals, "0").replace(/0+$/, "");
  return `${neg ? "-" : ""}${whole}${frac ? `.${frac}` : ""}`;
}

/** Round a decimal string for people: "85" -> "85.00", "0.00123" -> "0.0012". */
export function displayAmount(decimalString) {
  const n = Number(decimalString);
  if (!Number.isFinite(n)) return null;
  if (n === 0) return "0.00";
  if (Math.abs(n) >= 0.01) return n.toFixed(2);
  return n.toPrecision(2);
}

/** "0x1234567890abcdef..." -> "0x1234…cdef" */
export function shortAddress(address) {
  const a = String(address ?? "");
  return a.length > 12 ? `${a.slice(0, 6)}…${a.slice(-4)}` : a;
}
