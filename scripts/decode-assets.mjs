// Decode base64 asset files in assets-b64/ back into public/ before build.
// Images are stored as .b64 text files in the repo because they were pushed
// through a text-only channel. This script restores the real binary files.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(root, "assets-b64");
const outDir = join(root, "public");

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith(".b64")) out.push(full);
  }
  return out;
}

let count = 0;
for (const file of walk(srcDir)) {
  const rel = relative(srcDir, file).replace(/\.b64$/, "");
  const dest = join(outDir, rel);
  mkdirSync(dirname(dest), { recursive: true });
  const b64 = readFileSync(file, "utf8").replace(/\s+/g, "");
  writeFileSync(dest, Buffer.from(b64, "base64"));
  count++;
}
console.log(`Decoded ${count} asset files into public/`);
