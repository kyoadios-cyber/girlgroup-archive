// 문법·구성 검사: 인라인 스크립트, data.js, 서비스워커, manifest, 아이콘·폰트 파일 존재 확인.
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const src = join(fileURLToPath(new URL(".", import.meta.url)), "..", "src");
let fail = 0;
const ok = (m) => console.log("OK  " + m);
const bad = (m) => { console.error("FAIL " + m); fail++; };

const html = readFileSync(join(src, "index.html"), "utf8");
[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach((m, i) => {
  try { new vm.Script(m[1]); ok(`index.html 인라인 스크립트 #${i + 1} 문법`); } catch (e) { bad(`인라인 스크립트 #${i + 1}: ${e.message}`); }
});
for (const f of ["data.js", "social.js", "photos.js", "albums.js", "sw.js"]) {
  try { new vm.Script(readFileSync(join(src, f), "utf8")); ok(`${f} 문법`); } catch (e) { bad(`${f}: ${e.message}`); }
}
import { readdirSync } from "node:fs";
for (const f of readdirSync(join(src, "menus")).filter((n) => n.endsWith(".js"))) {
  try { new vm.Script(readFileSync(join(src, "menus", f), "utf8")); ok(`menus/${f} 문법`); } catch (e) { bad(`menus/${f}: ${e.message}`); }
}
const ctx = { window: {} };
vm.runInNewContext(readFileSync(join(src, "data.js"), "utf8"), ctx);
ctx.window.GG_DETAIL?.length ? ok(`데이터 상세 ${ctx.window.GG_DETAIL.length}팀`) : bad("GG_DETAIL 비어 있음");
const mf = JSON.parse(readFileSync(join(src, "manifest.webmanifest"), "utf8"));
for (const i of mf.icons) existsSync(join(src, i.src)) ? ok("아이콘 " + i.src) : bad("아이콘 없음 " + i.src);
const css = readFileSync(join(src, "fonts.css"), "utf8");
const urls = [...css.matchAll(/url\(\.\/(fonts\/[^)]+)\)/g)].map((m) => m[1]);
const miss = urls.filter((u) => !existsSync(join(src, u)));
miss.length ? bad("폰트 파일 없음 " + miss.length + "개") : ok(`폰트 파일 ${urls.length}개 존재`);
if (/fonts\.googleapis|fonts\.gstatic/.test(html + css)) bad("외부 웹폰트 참조가 남아 있음"); else ok("외부 웹폰트 참조 없음");
process.exit(fail ? 1 : 0);
