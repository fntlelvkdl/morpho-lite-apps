import { type Deployments } from "@morpho-org/uikit/lib/deployments";
import { ReactNode } from "react";
import { plumeMainnet } from "wagmi/chains";

export const APP_DETAILS = {
  // NOTE: Should always match the title in `index.html` (won't break anything, but should be correct)
  name: import.meta.env.VITE_APP_TITLE || "Helios Finance",
  description: "Decentralized lending and borrowing platform",
  url: "https://helios.finance",
  icon: "/favicon.svg",
};

export const WORDMARK = "/helios-logo.png"; // Helios Finance wordmark

export const MIN_TIMELOCK = 3 * 24 * 60 * 60; // For filtering vaults

export const DEFAULT_CHAIN = plumeMainnet;

export const TRANSACTION_DATA_SUFFIX = "0x117E"; // (L I T E)

export const TERMS_OF_USE = "https://helios.finance/terms";
export const RISKS_DOCUMENTATION = "https://docs.helios.finance/risks/";
export const ADDRESSES_DOCUMENTATION = "https://docs.helios.finance/addresses";
export const SHARED_LIQUIDITY_DOCUMENTATION = "https://docs.morpho.org/build/borrow/concepts/public-allocator";

export const BANNERS: Record<keyof Deployments, { color: string; text: ReactNode }> = {};
