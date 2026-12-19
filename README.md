# Fastest CSV Dedupe Sprint in Node

[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/nandorp28/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/nandorp28/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

A judged-text entry for the make.fun bounty above. `main.ts` writes
`/output/entry.txt` containing one short Node program, `main.mjs`, that
deduplicates CSV rows: it reads each `/input/<id>.in`, keeps the header
once unchanged, removes exact duplicate data rows (whole-line comparison,
first occurrence and original order kept), ignores a single trailing
empty line, and writes `/output/<id>.out` with every line
newline-terminated. One pass, one `Set` hash lookup per row, `node:fs`
only — no dependencies.

## Run

```sh
node main.ts        # writes /output/entry.txt (Node 22.18+)
```

The emitted `main.mjs` then runs standalone with `node main.mjs`,
reading `/input/*.in` and writing the matching `/output/*.out` files.

## License

MIT — see [LICENSE](LICENSE).
