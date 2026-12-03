import { mkdirSync, writeFileSync } from "node:fs";

// Sell Sunscreen to a Vampire — one fixed line, no randomness, no dates.
// The vampire's problem: six centuries of losing every morning to the sun.
// The pitch: sunscreen is the purchase — it buys brunch in the sunshine,
// the first daylight meal in 600 years, without bursting into flames.
const ENTRY =
  "Six centuries a vampire, and the sun still wins every morning — sunscreen buys you brunch in the sunshine, without bursting into flames.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
