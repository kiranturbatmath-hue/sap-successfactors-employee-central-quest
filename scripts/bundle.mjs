// Build a private-preview folder with a download of the standalone app and its sources.
// The copy inside the archive has no link to an absent archive.
import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
const preview = "dist/index.html";
const game = readFileSync(preview, "utf8");
mkdirSync("dist/standalone", { recursive: true });
copyFileSync(preview, "dist/standalone/EC-Quest.html");
execFileSync("zip", [
  "-q",
  "-r",
  "dist/EC-Quest.zip",
  "README.md",
  "docs",
  "NOTICE.md",
  ".gitignore",
  ".gitattributes",
  ".nvmrc",
  "THIRD-PARTY-NOTICES.txt",
  "src",
  "scripts",
  "tests",
  "index.html",
  "package.json",
  "package-lock.json",
  "tsconfig.json",
  "vite.config.ts",
]);
execFileSync("zip", [
  "-q",
  "-j",
  "dist/EC-Quest.zip",
  "dist/standalone/EC-Quest.html",
]);
writeFileSync(
  preview,
  game.replace("<head>", '<head><meta name="ec-package" content="1">'),
);
