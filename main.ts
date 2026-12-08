import { mkdirSync, writeFileSync } from "node:fs";

// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// One compact, repeatable formula, applied beat by beat to the example
// Short "I Let My AI Farm a Testnet While I Slept" (30s, faceless).
const ENTRY =
  "0-2s: alarm 06:00, 'AI FARMED AS I SLEPT', VO 'It earned-but 1 trade broke.' CAPS: word-by-word, bold white, yellow $=payoff, low. 2-8: 02:00/03:30/05:00; 9-16 fail; 17-23 balance; 24-30 'Again tonight?' loops. CapCut caps 9:16/1080p/30fps TTS 1x. Next: same frame/caps, new loop";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
