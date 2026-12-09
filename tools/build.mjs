// UseCue build: minify src/ -> site/, then stamp a content hash into every page's
// CSS/JS links (?v=<hash>) so browsers can cache them for a year and still pick up changes.
// Run from the repo root:  node tools/build.mjs
// Needs Node 18+ and internet the first time (npx fetches esbuild). Output is plain static files.
import { execFileSync, execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const site = join(root, "site");
const ESBUILD = "esbuild@0.24.0";
const jobs = [
  ["src/shared.css", "site/css/shared.min.css"],
  ["src/shared.js", "site/js/shared.min.js"],
];

const hashes = {};
for (const [from, to] of jobs) {
  mkdirSync(dirname(join(root, to)), { recursive: true });
  const args = ["--yes", ESBUILD, from, "--minify", "--target=es2018,chrome90,safari14", `--outfile=${to}`, "--log-level=warning"];
  if (process.platform === "win32") execSync(`npx ${args.join(" ")}`, { cwd: root, stdio: "inherit" });
  else execFileSync("npx", args, { cwd: root, stdio: "inherit" });
  const out = readFileSync(join(root, to));
  hashes[to.split("/").pop()] = createHash("sha256").update(out).digest("hex").slice(0, 10);
  console.log(`${to}  ${(out.length / 1024).toFixed(1)} KB  v=${hashes[to.split("/").pop()]}`);
}

// Rewrite ?v= on every HTML page under site/
const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
for (const file of walk(site).filter(f => f.endsWith(".html"))) {
  let html = readFileSync(file, "utf8"), before = html;
  for (const [name, h] of Object.entries(hashes)) {
    html = html.replace(new RegExp(`(${name.replace(/\./g, "\\.")})(\\?v=[a-z0-9]+)?`, "g"), `$1?v=${h}`);
  }
  if (html !== before) { writeFileSync(file, html); console.log("updated", file.replace(root, "")); }
}
