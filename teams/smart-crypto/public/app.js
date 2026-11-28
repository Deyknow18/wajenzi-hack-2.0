// Smart Crypto front end. Talks only to this app's own /api routes; the
// browser never sees the Celina or Claude keys.

const UI = {
  en: {
    headline: "Check a wallet before you send money",
    lede: "Paste a Celo wallet address to see whether it looks safe, or a transaction hash to see what it did, in plain words.",
    tabWallet: "Check a wallet",
    tabTx: "Explain a transaction",
    addressLabel: "Celo wallet address",
    checkBtn: "Check",
    hashLabel: "Transaction hash",
    explainBtn: "Explain",
    trySample: "Or try a sample:",
    working: "Checking on Celo…",
    verdict_green: "Looks OK",
    verdict_yellow: "Be careful",
    verdict_red: "High risk",
    why: "Why",
    moved: "What moved",
    details: "Details",
    f_address: "Address",
    f_type: "Type",
    personal: "Personal wallet",
    contract: "Smart contract",
    f_nonce: "Transactions sent",
    f_celo: "CELO balance",
    f_stables: "Stablecoins",
    none: "None",
    f_human: "Human check",
    verified: "Verified",
    notVerified: "Not verified",
    unknown: "Unknown",
    f_rep: "Reputation score",
    noRecord: "No record",
    f_hash: "Hash",
    f_block: "Block",
    f_from: "From",
    f_to: "To",
    status_success: "Succeeded",
    status_failed: "Failed",
    status_pending: "Pending",
    status_unknown: "Status unknown",
    noTransfers: "No money or tokens moved.",
    contractCall: "This called a contract, not a simple payment, so we can't list what moved.",
    rawUnits: "raw units, unknown token",
    checkedAt: "Checked {time}",
    savedResult: "Saved result from {time}",
    emptyAddress: "Paste a wallet address first.",
    emptyHash: "Paste a transaction hash first.",
    netError: "Couldn't reach the server. Check your connection and try again.",
    unknownError: "Something went wrong. Please try again.",
    footer: "Reads live data from Celo mainnet through the Celina API. This is a guide, not a guarantee: only send money to people you trust.",
  },
  sw: {
    headline: "Kagua pochi kabla ya kutuma pesa",
    lede: "Bandika anwani ya pochi ya Celo uone kama inaonekana salama, au hashi ya muamala uone ulifanya nini, kwa maneno rahisi.",
    tabWallet: "Kagua pochi",
    tabTx: "Eleza muamala",
    addressLabel: "Anwani ya pochi ya Celo",
    checkBtn: "Kagua",
    hashLabel: "Hashi ya muamala",
    explainBtn: "Eleza",
    trySample: "Au jaribu mfano:",
    working: "Inakagua kwenye Celo…",
    verdict_green: "Inaonekana salama",
    verdict_yellow: "Kuwa makini",
    verdict_red: "Hatari kubwa",
    why: "Kwa nini",
    moved: "Kilichohamishwa",
    details: "Maelezo",
    f_address: "Anwani",
    f_type: "Aina",
    personal: "Pochi binafsi",
    contract: "Mkataba-erevu",
    f_nonce: "Miamala iliyotumwa",
    f_celo: "Salio la CELO",
    f_stables: "Stablecoin",
    none: "Hakuna",
    f_human: "Uthibitisho wa mtu",
    verified: "Imethibitishwa",
    notVerified: "Haijathibitishwa",
    unknown: "Haijulikani",
    f_rep: "Alama ya sifa",
    noRecord: "Hakuna rekodi",
    f_hash: "Hashi",
    f_block: "Bloku",
    f_from: "Kutoka",
    f_to: "Kwenda",
    status_success: "Imefanikiwa",
    status_failed: "Imeshindwa",
    status_pending: "Inasubiri",
    status_unknown: "Hali haijulikani",
    noTransfers: "Hakuna pesa wala tokeni iliyohamishwa.",
    contractCall: "Huu uliita mkataba, si malipo ya kawaida, kwa hiyo hatuwezi kuorodhesha kilichohamishwa.",
    rawUnits: "vipimo ghafi, tokeni isiyojulikana",
    checkedAt: "Imekaguliwa {time}",
    savedResult: "Matokeo yaliyohifadhiwa ya {time}",
    emptyAddress: "Bandika anwani ya pochi kwanza.",
    emptyHash: "Bandika hashi ya muamala kwanza.",
    netError: "Imeshindikana kufikia seva. Angalia mtandao wako kisha ujaribu tena.",
    unknownError: "Hitilafu imetokea. Tafadhali jaribu tena.",
    footer: "Inasoma data halisi kutoka Celo mainnet kupitia Celina API. Huu ni mwongozo, si hakikisho: tuma pesa kwa watu unaowaamini tu.",
  },
};

const MARKS = { good: "✓", warn: "!", bad: "✕", info: "•" };
const BADGES = { green: "✓", yellow: "!", red: "✕" };

const state = { lang: loadLang(), tab: "wallet", last: null, samples: null, requestId: 0 };

const $ = (sel) => document.querySelector(sel);
const statusEl = $("#status");
const resultEl = $("#result");

// ---------------------------------------------------------------- helpers

function t(key, vars = {}) {
  let s = UI[state.lang][key] ?? UI.en[key] ?? key;
  for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
  return s;
}

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === "class") node.className = v;
    else node.setAttribute(k, v === true ? "" : v);
  }
  for (const child of children.flat()) {
    if (child === null || child === undefined || child === false) continue;
    node.append(child instanceof Node ? child : String(child));
  }
  return node;
}

const short = (a) => (a && a.length > 12 ? `${a.slice(0, 6)}…${a.slice(-4)}` : a ?? "");

function formatTime(iso) {
  try {
    return new Date(iso).toLocaleString(state.lang === "sw" ? "sw-KE" : "en-GB", { dateStyle: "medium", timeStyle: "short" });
  } catch {
    return iso;
  }
}

function loadLang() {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (fromUrl === "en" || fromUrl === "sw") return fromUrl;
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "sw") return saved;
  } catch {
    /* storage blocked: fall through */
  }
  return (navigator.language || "").toLowerCase().startsWith("sw") ? "sw" : "en";
}

function saveLang(lang) {
  try {
    localStorage.setItem("lang", lang);
  } catch {
    /* ignore */
  }
}

// ---------------------------------------------------------------- static text, tabs, samples

function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === state.lang));
  });
  renderSamples();
}

function selectTab(tab, { focus = false } = {}) {
  state.tab = tab;
  document.querySelectorAll('[role="tab"]').forEach((btn) => {
    const selected = btn.dataset.tab === tab;
    btn.setAttribute("aria-selected", String(selected));
    btn.tabIndex = selected ? 0 : -1;
    if (selected && focus) btn.focus();
  });
  $("#panel-wallet").hidden = tab !== "wallet";
  $("#panel-tx").hidden = tab !== "tx";
}

function renderSamples() {
  if (!state.samples) return;
  const make = (items, kind) =>
    items.map((item) =>
      el(
        "button",
        { type: "button", title: kind === "wallet" ? item.address : item.hash },
        item.label[state.lang] ?? item.label.en,
      ),
    );
  const wallets = make(state.samples.wallets ?? [], "wallet");
  wallets.forEach((btn, i) => btn.addEventListener("click", () => sample("wallet", state.samples.wallets[i].address)));
  $("#wallet-samples").replaceChildren(...wallets);

  const txs = make(state.samples.transactions ?? [], "tx");
  txs.forEach((btn, i) => btn.addEventListener("click", () => sample("tx", state.samples.transactions[i].hash)));
  $("#tx-samples").replaceChildren(...txs);
}

function sample(kind, value) {
  (kind === "wallet" ? $("#address") : $("#hash")).value = value;
  run(kind, value);
}

// ---------------------------------------------------------------- requests

async function run(kind, rawValue) {
  const value = rawValue.trim();
  if (!value) return showError(t(kind === "wallet" ? "emptyAddress" : "emptyHash"));

  state.last = { kind, value };
  const id = ++state.requestId;
  setBusy(true);
  statusEl.className = "status";
  statusEl.textContent = t("working");
  resultEl.replaceChildren();
  updateUrl(kind, value);

  try {
    const res = await fetch(kind === "wallet" ? "/api/check" : "/api/tx", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(kind === "wallet" ? { address: value, lang: state.lang } : { hash: value, lang: state.lang }),
    });
    const body = await res.json().catch(() => ({}));
    if (id !== state.requestId) return; // a newer request replaced this one
    if (!res.ok) return showError(body.error || t("unknownError"));
    statusEl.textContent = "";
    resultEl.replaceChildren(kind === "wallet" ? walletCard(body) : txCard(body));
  } catch {
    if (id === state.requestId) showError(t("netError"));
  } finally {
    if (id === state.requestId) setBusy(false);
  }
}

function setBusy(busy) {
  document.querySelectorAll("button.primary").forEach((b) => (b.disabled = busy));
}

function showError(message) {
  statusEl.className = "status error";
  statusEl.textContent = message;
  resultEl.replaceChildren();
}

function updateUrl(kind, value) {
  try {
    const url = new URL(location.href);
    url.search = "";
    url.searchParams.set(kind === "wallet" ? "address" : "tx", value);
    if (state.lang !== "en") url.searchParams.set("lang", state.lang);
    history.replaceState(null, "", url);
  } catch {
    /* ignore */
  }
}

// ---------------------------------------------------------------- result cards

function walletCard(d) {
  const f = d.facts ?? {};
  const human = f.human === true ? `${t("verified")}${f.humanVia?.length ? ` (${f.humanVia.join(", ")})` : ""}` : f.human === false ? t("notVerified") : t("unknown");
  const rep =
    f.reputation === null || f.reputation === undefined
      ? t("unknown")
      : f.reputation.score === null
        ? t("noRecord")
        : `${Math.round(f.reputation.score * 100)}/100${f.reputation.tier ? ` (${f.reputation.tier})` : ""}`;
  const stables = f.stablecoins === null || f.stablecoins === undefined ? t("unknown") : f.stablecoins.length ? f.stablecoins.map((c) => `${c.amount} ${c.symbol}`).join(", ") : t("none");

  return el(
    "article",
    { class: `card verdict-${d.verdict}` },
    el(
      "div",
      { class: "verdict" },
      el("span", { class: "badge", "aria-hidden": "true" }, BADGES[d.verdict]),
      el("div", {}, el("p", { class: "verdict-label" }, t(`verdict_${d.verdict}`)), el("p", { class: "sub" }, short(d.address))),
    ),
    el(
      "div",
      { class: "body" },
      el("p", { class: "summary" }, d.summary),
      el("h2", { class: "section" }, t("why")),
      el(
        "ul",
        { class: "signals" },
        (d.signals ?? []).map((s) =>
          el("li", { class: `sig-${s.level}` }, el("span", { class: "mark", "aria-hidden": "true" }, MARKS[s.level]), el("span", {}, s.text)),
        ),
      ),
      el(
        "details",
        {},
        el("summary", {}, t("details")),
        el(
          "dl",
          {},
          row(t("f_address"), el("span", { class: "mono" }, d.address)),
          row(t("f_type"), f.isContract ? t("contract") : t("personal")),
          f.isContract ? null : row(t("f_nonce"), f.nonce ?? t("unknown")),
          row(t("f_celo"), f.celo ?? t("unknown")),
          row(t("f_stables"), stables),
          row(t("f_human"), human),
          row(t("f_rep"), rep),
        ),
      ),
      el("p", { class: "meta" }, t(d.cached ? "savedResult" : "checkedAt", { time: formatTime(d.checkedAt) })),
    ),
  );
}

function txCard(d) {
  const verdict = d.status === "success" ? "green" : d.status === "failed" ? "red" : "yellow";
  const transfers = d.status === "failed" ? [] : d.transfers ?? [];
  return el(
    "article",
    { class: `card verdict-${verdict}` },
    el(
      "div",
      { class: "verdict" },
      el("span", { class: "badge", "aria-hidden": "true" }, BADGES[verdict]),
      el(
        "div",
        {},
        el("p", { class: "verdict-label" }, t(UI.en[`status_${d.status}`] ? `status_${d.status}` : "status_unknown")),
        el("p", { class: "sub" }, d.block ? `${t("f_block")} ${d.block}` : short(d.hash)),
      ),
    ),
    el(
      "div",
      { class: "body" },
      el("p", { class: "summary" }, d.summary),
      el("h2", { class: "section" }, t("moved")),
      transfers.length
        ? el("ul", { class: "transfers" }, transfers.map(transferItem))
        : el("p", { class: "muted" }, t(d.contractCall && d.status !== "failed" ? "contractCall" : "noTransfers")),
      el(
        "details",
        {},
        el("summary", {}, t("details")),
        el(
          "dl",
          {},
          row(t("f_hash"), el("span", { class: "mono" }, d.hash)),
          row(t("f_block"), d.block || t("unknown")),
          row(t("f_from"), el("span", { class: "mono" }, d.from ?? t("unknown"))),
          row(t("f_to"), el("span", { class: "mono" }, d.to ?? t("unknown"))),
        ),
      ),
      el("p", { class: "meta" }, t(d.cached ? "savedResult" : "checkedAt", { time: formatTime(d.checkedAt) })),
    ),
  );
}

function transferItem(tr) {
  const amount =
    tr.kind === "nft" ? `NFT #${tr.tokenId}` : tr.rawUnits ? `${tr.amount} (${t("rawUnits")})` : `${tr.amount} ${tr.symbol}`;
  return el(
    "li",
    {},
    el("div", { class: "amount" }, amount),
    el("div", { class: "route" }, `${short(tr.from)} → ${short(tr.to)}`),
  );
}

function row(label, value) {
  return [el("dt", {}, label), el("dd", {}, value)];
}

// ---------------------------------------------------------------- wiring

$("#wallet-form").addEventListener("submit", (e) => {
  e.preventDefault();
  run("wallet", $("#address").value);
});
$("#tx-form").addEventListener("submit", (e) => {
  e.preventDefault();
  run("tx", $("#hash").value);
});

document.querySelectorAll("[data-lang]").forEach((btn) =>
  btn.addEventListener("click", () => {
    if (btn.dataset.lang === state.lang) return;
    state.lang = btn.dataset.lang;
    saveLang(state.lang);
    applyLanguage();
    // Re-run the last lookup in the new language. The server cache means no extra Celina credits.
    if (state.last && resultEl.childElementCount) run(state.last.kind, state.last.value);
  }),
);

const tabs = [...document.querySelectorAll('[role="tab"]')];
tabs.forEach((btn, i) => {
  btn.addEventListener("click", () => selectTab(btn.dataset.tab));
  btn.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    selectTab(next.dataset.tab, { focus: true });
  });
});

applyLanguage();

fetch("/api/samples")
  .then((r) => r.json())
  .then((samples) => {
    state.samples = samples;
    renderSamples();
  })
  .catch(() => {});

// Deep links: /?address=0x... or /?tx=0x... run straight away (handy for the README demo link).
const params = new URLSearchParams(location.search);
if (params.get("tx")) {
  selectTab("tx");
  $("#hash").value = params.get("tx");
  run("tx", params.get("tx"));
} else if (params.get("address")) {
  $("#address").value = params.get("address");
  run("wallet", params.get("address"));
}
