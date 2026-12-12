// src/ 안의 파일 목록과 내용 해시로 src/asset-manifest.json 을 만듭니다 (서비스워커 캐시 버전 = 해시).
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..", "src");
const SKIP = new Set(["asset-manifest.json", "sw.js"]);

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const files = walk(root)
  .map((p) => relative(root, p).split(sep).join("/"))
  .filter((f) => !SKIP.has(f) && !f.startsWith("."))
  .sort();

const h = createHash("sha256");
for (const f of [...files, "sw.js"]) {
  h.update(f);
  h.update(readFileSync(join(root, f)));
}
const version = h.digest("hex").slice(0, 12);
const manifest = { version, files: ["./", ...files] };
writeFileSync(join(root, "asset-manifest.json"), JSON.stringify(manifest, null, 1) + "\n");
console.log(`asset-manifest.json: ${files.length}개 파일, 버전 ${version}`);
