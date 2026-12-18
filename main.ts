const { chmodSync, mkdirSync, writeFileSync } = require("node:fs");

const line = "Out of office: my staff left on vacation, so I am napping on the closed laptop and pushing all urgent requests off the desk.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, line, { encoding: "utf8", mode: 0o644 });
chmodSync(outPath, 0o644);
