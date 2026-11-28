// Server-side text in English and Swahili: reasons, fallback summaries and
// error messages. Swahili is a first draft: have a native speaker review it.

import { shortAddress } from "./format.js";

export const LANGS = ["en", "sw"];
export const pickLang = (value) => (LANGS.includes(value) ? value : "en");

const pct = (score) => `${Math.round(score * 100)}/100`; // AgentKarma scores are out of 100

const REASONS = {
  en: {
    contract: () => "This is a smart contract, not a personal wallet",
    brand_new: () => "Brand-new wallet: it has never sent a transaction",
    few_tx: ({ n }) => `Only ${n} transaction${n === 1 ? "" : "s"} sent so far`,
    active: ({ n }) => `Sent ${n} transactions`,
    human: ({ via }) => (via.length ? `Verified human (${via.join(", ")})` : "Verified human"),
    not_human: () => "Not verified as a unique human",
    human_unknown: () => "Couldn't check human verification",
    low_reputation: ({ score }) => `Low AgentKarma reputation (${pct(score)})`,
    good_reputation: ({ score }) => `Good AgentKarma reputation (${pct(score)})`,
    reputation: ({ score }) => `AgentKarma reputation ${pct(score)}`,
    reputation_unknown: () => "Couldn't check reputation",
    holds: ({ items }) => `Holds ${items.join(", ")}`,
    empty: () => "Holds no CELO or stablecoins",
  },
  sw: {
    contract: () => "Hii ni mkataba-erevu (smart contract), si pochi ya mtu binafsi",
    brand_new: () => "Pochi mpya kabisa: haijawahi kutuma muamala wowote",
    few_tx: ({ n }) => `Imetuma miamala ${n} tu hadi sasa`,
    active: ({ n }) => `Imetuma miamala ${n}`,
    human: ({ via }) =>
      via.length ? `Imethibitishwa kuwa mtu halisi (${via.join(", ")})` : "Imethibitishwa kuwa mtu halisi",
    not_human: () => "Haijathibitishwa kuwa mtu halisi",
    human_unknown: () => "Hatukuweza kuangalia kama ni mtu halisi",
    low_reputation: ({ score }) => `Sifa ya AgentKarma iko chini (${pct(score)})`,
    good_reputation: ({ score }) => `Sifa nzuri ya AgentKarma (${pct(score)})`,
    reputation: ({ score }) => `Sifa ya AgentKarma ${pct(score)}`,
    reputation_unknown: () => "Hatukuweza kuangalia sifa",
    holds: ({ items }) => `Ina ${items.join(", ")}`,
    empty: () => "Haina CELO wala stablecoin",
  },
};

export function reasonText(signal, lang) {
  const fn = REASONS[pickLang(lang)][signal.code];
  return fn ? fn(signal.params ?? {}) : signal.code;
}

const VERDICT_SENTENCE = {
  en: {
    green: "This wallet looks normal.",
    yellow: "Be careful with this address.",
    red: "This address looks risky.",
  },
  sw: {
    green: "Pochi hii inaonekana ya kawaida.",
    yellow: "Kuwa makini na anwani hii.",
    red: "Anwani hii inaonekana hatari.",
  },
};

/** The summary used when the AI is off, slow or fails. */
export function walletTemplate(verdict, signals, lang) {
  const l = pickLang(lang);
  const important = signals.filter((s) => s.level !== "info").slice(0, 2);
  const chosen = important.length ? important : signals.slice(0, 2);
  const reasons = chosen.map((s) => `${reasonText(s, l)}.`);
  return [VERDICT_SENTENCE[l][verdict], ...reasons].join(" ");
}

const TX = {
  en: {
    transfer: (t) => `From ${shortAddress(t.from)} to ${shortAddress(t.to)}: ${amountText(t, "en")}`,
    none: "No money or tokens moved in this transaction",
    contract: (to) => `This transaction called a contract (${shortAddress(to)}). It isn't a simple payment, so we can't say exactly what moved`,
    success: (block) => `Confirmed in block ${block}, status: success.`,
    failed: (block) => `Included in block ${block}, but it failed, so nothing moved.`,
    pending: () => "Still pending: not confirmed yet.",
    unknown: (block) => `Included in block ${block}.`,
  },
  sw: {
    transfer: (t) => `Kutoka ${shortAddress(t.from)} kwenda ${shortAddress(t.to)}: ${amountText(t, "sw")}`,
    none: "Hakuna pesa wala tokeni iliyohamishwa katika muamala huu",
    contract: (to) => `Muamala huu uliita mkataba (${shortAddress(to)}). Si malipo ya kawaida, kwa hiyo hatuwezi kusema hasa nini kilihamishwa`,
    success: (block) => `Imethibitishwa kwenye bloku ${block}, hali: imefanikiwa.`,
    failed: (block) => `Iliingizwa kwenye bloku ${block}, lakini ilishindwa, kwa hiyo hakuna kilichohamishwa.`,
    pending: () => "Bado inasubiri: haijathibitishwa.",
    unknown: (block) => `Iliingizwa kwenye bloku ${block}.`,
  },
};

function amountText(t, lang) {
  if (t.kind === "nft") return `NFT #${t.tokenId} (${shortAddress(t.token)})`;
  if (t.rawUnits) {
    const note = lang === "sw" ? "vipimo ghafi, tokeni isiyojulikana" : "raw units, unknown token";
    return `${t.amount} (${note}) ${shortAddress(t.token)}`;
  }
  return `${t.amount} ${t.symbol}`;
}

/** "From 0xab…12 to 0xcd…34: 20.00 USDm. Confirmed in block N, status: success." */
export function txTemplate(tx, lang) {
  const s = TX[pickLang(lang)];
  const moved = tx.status === "failed" ? [] : tx.transfers;
  const what = moved.length
    ? moved.map(s.transfer).join("; ")
    : tx.contractCall && tx.status !== "failed"
      ? s.contract(tx.contractCall)
      : s.none;
  return `${what}. ${s[tx.status] ? s[tx.status](tx.block) : s.unknown(tx.block)}`;
}

const ERRORS = {
  en: {
    bad_address: "That doesn't look like a Celo address. It should start with 0x, followed by 40 letters and numbers.",
    bad_hash: "That doesn't look like a transaction hash. It should start with 0x, followed by 64 letters and numbers.",
    bad_request: "The request couldn't be read. Please try again.",
    rate_limited: "Too many checks in one minute. Please wait a moment and try again.",
    lookup_failed: "Celina couldn't read that address right now. Please try again.",
    tx_not_found: "We couldn't find that transaction on Celo mainnet.",
    upstream_down: "The Celo lookup service isn't responding. Please try again in a minute.",
    out_of_credits: "This demo has used up its lookups for now. Please try again later.",
    not_configured: "The server isn't set up yet: the Celina API key is missing or invalid.",
    unknown: "Something went wrong. Please try again.",
  },
  sw: {
    bad_address: "Hii haionekani kama anwani ya Celo. Inapaswa kuanza na 0x, ikifuatiwa na herufi na namba 40.",
    bad_hash: "Hii haionekani kama hashi ya muamala. Inapaswa kuanza na 0x, ikifuatiwa na herufi na namba 64.",
    bad_request: "Ombi halikuweza kusomeka. Tafadhali jaribu tena.",
    rate_limited: "Ukaguzi mwingi mno ndani ya dakika moja. Tafadhali subiri kidogo kisha ujaribu tena.",
    lookup_failed: "Celina haikuweza kusoma anwani hiyo kwa sasa. Tafadhali jaribu tena.",
    tx_not_found: "Hatukupata muamala huo kwenye Celo mainnet.",
    upstream_down: "Huduma ya kuangalia Celo haijibu. Tafadhali jaribu tena baada ya dakika moja.",
    out_of_credits: "Onyesho hili limemaliza ukaguzi wake kwa sasa. Tafadhali jaribu tena baadaye.",
    not_configured: "Seva bado haijawekwa tayari: ufunguo wa Celina API haupo au si sahihi.",
    unknown: "Hitilafu imetokea. Tafadhali jaribu tena.",
  },
};

export function errorText(code, lang) {
  return ERRORS[pickLang(lang)][code] ?? ERRORS[pickLang(lang)].unknown;
}
