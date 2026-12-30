# ショート動画スタジオ

`/short` で1本作る(題材を付けてもいい: `/short 乱数放送`)。手順は `.claude/skills/short/SKILL.md`。

## 命令
`studio/setup.sh` のあと `studio/studio.sh <命令> <話>`
- `new` 話のフォルダを作る / `voice [--kana]` 声と字幕の時刻 / `sound` BGMと効果音
- `stills [秒,秒]` 確認用の一覧画像 `out/<話>/sheet.jpg` / `video` 書き出しと自動検査 / `check` 検査だけ
- `PARTS=3 studio/studio.sh video <話>` 4等分のうち3番(0〜3)だけ書き出し直す。長さと、ほかの部分の絵を変えていないときだけ使う
- `GAIN=8.3 PARTS=- studio/studio.sh video <話>` 絵はそのまま、音量だけ変えて(元は6.3)つなぎ直す
- `NOVOICE=1 studio/studio.sh video <話>` 自分の声を入れる用も作る

## 台本 script.txt
- `#尺 66` 動画の長さ(61〜75秒)
- `@id 声色 速1.18 抑1.2 間0.3 読点0.6` 次の字幕行をまとめて1つの文として読む。声色: ふつう しっとり 囁き 熱血 不機嫌 喜び かなしみ
  - 囁き は毎回使わない(持ち主の希望)。最後の一言もふつうは しっとり か ふつう で読む
  - 任意: `音量1.5` `開始12.0` `直しワオ'>ワ'オ` (`--kana` で出た読みの一部を置きかえる。複数は `|` でつなぐ。`'` がアクセント、`/` が区切り)
- `字幕 = 読み` 字幕の `[ ]` は黄色、`/` は改行(1行10文字まで)。読みは数字も漢数字かひらがなで書く
- 1行だけ直しても、その行だけ作り直すので速い

## 音 sound.txt
書式は `engine/sound.py` の先頭。時刻は `@行id.字幕番号+0.1` で台本に合わせられる

## 投稿文 post.json
投稿文に「音声 VOICEVOX…」「※映像は…」は書かない(持ち主の希望)。声のクレジットは `engine/lib.js` が動画の最後2秒に自動で出す。

## 絵 scene.js
`template/scene.js` から始める。使える部品は `engine/lib.js` の最後の export。例は `episodes/001-wow/scene.js`(長いので必要な場面だけ読む)
