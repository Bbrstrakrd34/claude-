// walls/ の3つのファイルを1つにまとめて、アプリ用の RapperRaise/walls.html を作る。
// 使い方: node tools/build-walls.mjs（walls/ を直したら必ず実行する）
import { readFileSync, writeFileSync } from "node:fs";

let html = readFileSync("walls/index.html", "utf8");
const swap = (from, to) => {
  if (html.split(from).length !== 2) throw new Error(`置きかえる場所が1つに決まらない: ${from}`);
  html = html.replace(from, () => to);
};
for (const f of ["three.min.js", "logic.js"])
  swap(`<script src="${f}"></script>`, `<script>\n${readFileSync(`walls/${f}`, "utf8").trim()}\n</script>`);
// アプリは電波がなくても遊べるように、外のフォントを使わず iPhone の太字にする
swap('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&display=swap">\n', "");
swap('font-family:"Dela Gothic One",-apple-system,"Hiragino Sans",sans-serif;font-weight:400;', 'font-family:"Hiragino Sans",-apple-system,sans-serif;font-weight:900;');
swap("<!DOCTYPE html>\n", "<!DOCTYPE html>\n<!-- 自動で作ったファイル。直すときは walls/ を直して node tools/build-walls.mjs -->\n");
if (/(src|href)="/.test(html.replace(/<script>[\s\S]*?<\/script>/g, ""))) throw new Error("外部ファイルの読みこみが残っている");
writeFileSync("RapperRaise/walls.html", html);
console.log("RapperRaise/walls.html を作った");
