// BTC Tomorrow: The Sharpest One-Line Call
// Entry program: writes one exact BTC/USD close call for tomorrow
// (11 Dec 2026) plus its single catalyst to /output/entry.txt.
//
// Research at build time (10 Dec 2026, ~08:09 WIB):
//   - BTC spot price: $49,717 (CoinGecko simple price API).
//   - Catalyst: US spot Bitcoin ETFs took in $632 million net over
//     Dec 7-8, led by Fidelity's FBTC ($638.6M across the two days),
//     the biggest single-day inflow ($418M on Dec 8) since Oct 21,
//     after six weeks of heavy outflows. BTC had already rebounded
//     ~16% from its Dec 5 intraday low to the Dec 8 close.
// Call: a decisive step up to $51,000, above today's ~$49,717,
// carried by that returning ETF demand. One sentence, no hedge.

import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "Bitcoin closes tomorrow at $51,000 as $632 million of spot ETF inflows in two days, led by Fidelity, keeps the rebound alive.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
