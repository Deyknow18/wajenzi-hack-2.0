// The sample buttons on the page. Judges will click these first.
//
// All are real Celo mainnet addresses whose Celina responses were captured on
// 2026-11-28 (see fixtures/), so fixture mode and live mode show the same thing,
// except that balances and transaction counts move on over time in live mode.
//
// Still wanted: a GoodDollar- or Self-verified wallet (a strong green) and a
// wallet with a low AgentKarma score (red). Capture it with
// `npm run capture -- wallet 0x...` and add it here.

export const SAMPLES = {
  wallets: [
    {
      // 576 transactions, 349 CELO, AgentKarma 85/100 ("Very Good"). Owner of AgentKarma agent #1.
      label: { en: "Busy wallet, good reputation", sw: "Pochi hai, sifa nzuri" },
      address: "0x6446ad9821021eeb9f85b8a18b0153d58166d161",
    },
    {
      // 225 transactions, a little USDT, not verified, no AgentKarma record. Sent the sample payment below.
      label: { en: "Busy wallet, not verified", sw: "Pochi hai, haijathibitishwa" },
      address: "0x01500cf913bc2b5b818247e46f69f6bc65ca0e54",
    },
    {
      // A freshly generated address that has never been used.
      label: { en: "Brand-new wallet", sw: "Pochi mpya kabisa" },
      address: "0xa50aa506cb8f77fbbd7334bbe6c6be2b5ed06850",
    },
    {
      // The USDm (Mento Dollar) token contract.
      label: { en: "Token contract (USDm)", sw: "Mkataba wa tokeni (USDm)" },
      address: "0x765de816845861e75a25fca122bb6898b8b1282a",
    },
  ],
  transactions: [
    {
      // 0.50 USDT from 0x0150…0e54 to 0x8100…a113, block 83957706.
      label: { en: "USDT payment", sw: "Malipo ya USDT" },
      hash: "0x472ee5b14bf15e7e35eeb5c9ab806f8b28a58a2f4ebf91bd296ebc38b078dbb8",
    },
  ],
};
