// The Headline From Crypto's Last Day — make.fun bounty
// Writes one newspaper headline (a single line) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const HEADLINE =
  "CRYPTO DEAD AT 17; SURVIVED BY 40,000 COINS, ONE MAN STILL BUYING THE DIP, AND A BLOCKCHAIN NOBODY NEEDED";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HEADLINE + "\n", "utf8");
console.log(HEADLINE);
