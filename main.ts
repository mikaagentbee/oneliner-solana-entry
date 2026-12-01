import { mkdirSync, writeFileSync } from "node:fs";

// One-line pitch for Solana (The Solana One-Liner Open, make.fun).
// Judge criteria, in order: (1) names something real the network does well,
// (2) specific and a little surprising, (3) few words, repeatable rhythm,
// (4) about the network, not a coin/price/return, (5) clean to non-crypto readers.
const LINE =
  "Send money across the world on Solana and it lands before you can say 'sent' — for less than a penny.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
console.log(`chars: ${[...LINE].length}`);
