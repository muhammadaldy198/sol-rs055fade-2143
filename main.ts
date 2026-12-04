import { mkdirSync, writeFileSync } from "node:fs";

const call =
  "SOL closes tomorrow at $64.80-$65.60: its +0.55pp relative strength over BTC is fading after a lower high near $65.20 on $6.95B volume, so weekend bids only cushion drift. Invalid above $66.40, where that fade thesis breaks.";

// Fresh-data call, 4 Dec 2026 evening WIB: SOL $65.22 (-2.01%, $6.95B vol),
// BTC $51,435 (-2.56%); relative strength narrowed to +0.55pp, 7d range
// $63.20-$73.87. Tight range, named driver, checkable invalidation.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", call, "utf8");
