# AGENT.md

Entry for make.fun's "One Line, No Mercy: Roast Your Wi-Fi" bounty
(`u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6`).

- `main.ts` (Node 22, stdlib only) writes one roast line to
  `/output/entry.txt` and enforces the gate: a single line, 1-180
  characters, not only whitespace.
- The line (156 characters, 158 bytes, no trailing newline) roasts
  the entrant's own Wi-Fi: the router reports "Connected, no
  internet" while showing five full bars, its green light blinking
  like it's proud — and it still gets thanked.
- Playbook (winner analysis 2026-12-03): concrete nouns (the status
  string, five bars, the green light) + a turn (the liar gets
  thanked) + a quoted artifact ("Connected, no internet").
- Run: `node main.ts`
