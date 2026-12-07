// HTML の中の <script> を取り出して、JavaScript の文法エラーがないか調べる。
// 使い方: node tools/check-html.mjs            （RapperRaise/*.html を全部）
//        node tools/check-html.mjs city.html  （ファイルを指定）
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";

const dir = "RapperRaise";
const files = process.argv.slice(2).length
  ? process.argv.slice(2).map((f) => (f.includes("/") ? f : join(dir, f)))
  : readdirSync(dir).filter((f) => f.endsWith(".html")).map((f) => join(dir, f));

let bad = 0;
for (const file of files) {
  const html = readFileSync(file, "utf8");
  const re = /<script(\s[^>]*)?>([\s\S]*?)<\/script>/g;
  let m, n = 0;
  while ((m = re.exec(html))) {
    const attrs = m[1] || "";
    if (/\bsrc=/.test(attrs) || !m[2].trim()) continue;
    n++;
    const startLine = html.slice(0, m.index).split("\n").length;
    try {
      new vm.Script(m[2], { filename: file, lineOffset: startLine - 1 });
    } catch (e) {
      if (e instanceof SyntaxError) {
        bad++;
        const where = (e.stack || "").split("\n")[0];
        console.log(`NG ${file}（${startLine}行目からの script）: ${e.message}  ${where.slice(0, 200)}`);
      } else throw e;
    }
  }
  if (!bad) console.log(`OK ${file}（script ${n}個）`);
}
process.exit(bad ? 1 : 0);
