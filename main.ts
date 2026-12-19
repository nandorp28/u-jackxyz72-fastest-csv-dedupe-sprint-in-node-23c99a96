import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// main.mjs: exact whole-line CSV dedupe, first occurrence wins
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
mkdirSync("/output", { recursive: true });
for (const name of readdirSync("/input")) {
  if (!name.endsWith(".in")) continue;
  const lines = readFileSync("/input/" + name, "utf8").split("\\n");
  if (lines.at(-1) === "") lines.pop(); // ignore single trailing empty line
  const seen = new Set(), out = []; // header enters seen first: printed once
  for (const line of lines) {
    const before = seen.size; // O(n) one pass, one Set hash lookup per row
    seen.add(line);
    if (seen.size !== before) out.push(line); // keep first, original order
  }
  writeFileSync("/output/" + name.slice(0, -3) + ".out",
    out.length ? out.join("\\n") + "\\n" : ""); // newline-ended; empty stays empty
}
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
