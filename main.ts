import * as fs from "node:fs";

// One-line roast of the entrant's own Wi-Fi network, for make.fun's
// "One Line, No Mercy: Roast Your Wi-Fi" bounty
// (u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6).
//
// Playbook (winner analysis 2026-12-03): concrete nouns + a turn +
// a quoted artifact, as a mini-scene. Here the concrete anchors are
// the router's own status string, five full bars and the blinking
// green light; the turn is that the lying router still gets thanked.
// The line is written in the first person, about the entrant's own
// network, as the judge's brief demands.
const text =
  "My router says 'Connected, no internet' with five full bars and a green light blinking like it's proud — the only liar in this flat that still gets thanked.";

// Gate: one line, 1-180 characters, UTF-8, not only whitespace.
// The line is 156 characters (158 bytes: the em-dash is 2 bytes),
// with no trailing newline.
if (text.length !== 156) {
  throw new Error(`Expected the 156-character roast, got ${text.length}`);
}
if (text.length < 1 || text.length > 180) {
  throw new Error(`Expected 1-180 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");

// Run: `node main.ts` (Node 22.18+ runs TypeScript directly).
// Exit 0 writes exactly the 156-character line to /output/entry.txt.
