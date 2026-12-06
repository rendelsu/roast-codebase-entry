import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const entry = "Your codebase has 47 TODOs older than the intern, a utils file that imports itself, and a README that just says \"good luck\" — it's not legacy code, it's a haunted house with CI.";

const outputDir = "/output";

mkdirSync(outputDir, { recursive: true, mode: 0o755 });
writeFileSync(outputDir + "/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
