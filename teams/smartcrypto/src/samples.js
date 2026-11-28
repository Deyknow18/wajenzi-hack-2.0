// The sample buttons on the page. Judges will click these first.
//
// TODO before demo day: replace the 0x1111.../0x2222.../0x3333... placeholders
// and the sample transaction with real Celo mainnet wallets and a real
// transaction whose live results you have checked, then capture fixtures for
// them (npm run capture -- wallet <address>, npm run capture -- tx <hash>)
// so fixture mode shows the same thing as live mode.

export const SAMPLES = {
  wallets: [
    {
      label: { en: "Active, verified wallet", sw: "Pochi hai, iliyothibitishwa" },
      address: "0x1111111111111111111111111111111111111111",
    },
    {
      label: { en: "Brand-new wallet", sw: "Pochi mpya kabisa" },
      address: "0x2222222222222222222222222222222222222222",
    },
    {
      label: { en: "Low-reputation wallet", sw: "Pochi yenye sifa ya chini" },
      address: "0x3333333333333333333333333333333333333333",
    },
    {
      // The USDm (Mento Dollar) token contract on Celo mainnet.
      label: { en: "Token contract (USDm)", sw: "Mkataba wa tokeni (USDm)" },
      address: "0x765DE816845861e75A25fCA122bb6898B8B1282a",
    },
  ],
  transactions: [
    {
      label: { en: "Stablecoin payment", sw: "Malipo ya stablecoin" },
      hash: "0xaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    },
  ],
};
