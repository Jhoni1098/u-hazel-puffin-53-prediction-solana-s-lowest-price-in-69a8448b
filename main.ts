// sol-lowest-price: predicts Solana's lowest price in USD over the next 24 hours.
// Writes a single bold one-line call to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Live context at build time (9 Dec 2026 ~01:10 UTC): SOL $59.79, +1.4% in 24h,
// but down ~17% on the week after the crypto security selloff. The bounce is
// fragile: the recent $58.68 low is the floor, and a break of $58 flushes stops
// and forces leveraged longs out. One exact number, one concrete reason — no hedge.
const ENTRY =
  "$56.90 — the -17% weekly slide cracks the $58 floor and forced long liquidations drive the flush.";

// Self-check the competition gate before writing: one line, 1-180 chars,
// non-blank, and it must name exactly one USD price.
const line = ENTRY.trim();
if (!line || line.length > 180 || line.includes("\n")) {
  throw new Error(`entry violates the 1-180 char single-line gate (${line.length} chars)`);
}
if ((line.match(/\$\d+\.\d{2}/g) ?? []).length !== 1) {
  throw new Error("entry must name exactly one USD price");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
