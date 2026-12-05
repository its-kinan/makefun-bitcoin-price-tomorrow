// Bitcoin Price Tomorrow: One Number, One Reason
// A deterministic program: it writes one exact Bitcoin price for the
// Binance BTC/USDT daily close at 00:00 UTC on the day after the entry
// deadline, plus one sentence of reasoning, to /output/entry.txt.
// No network, no clock, no randomness — the same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The call, reasoned from the market read at build time (2026-12-05 ~16:50 UTC):
// BTC spot ~$42,800 (CoinGecko $42,822, Coinbase $42,917), down 15.4% in 24h
// and ~28% in three days ($59,963 -> $52,886 -> $45,365 -> $42,812 daily closes).
// The tape is in a forced-selling flush with no reversal signal, so the call
// does not fight it: the close drifts a little lower, and the flush exhausts
// into the round-number shelf below, where dip-buyers defend the level.
const PRICE_USD = 41850;
const REASON =
  "Bitcoin has fallen nearly a third in three days on forced selling, and the round-number shelf below is the magnet — the flush exhausts into it as dip-buyers defend the level.";

const entry = `Bitcoin price tomorrow: $${PRICE_USD.toLocaleString("en-US")}\n${REASON}\n`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
