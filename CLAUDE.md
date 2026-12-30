# CLAUDE.md

このリポジトリで作業する Claude への説明書です。

## これは何か

歩数でポイントをためて、赤ちゃんをラッパーに育てる iOS ゲーム（SwiftUI）。
持ち主は日本語で話す。返事・コメント・画面の文字・コミットメッセージはすべて日本語。

- 対象は iPhone 15 の縦画面。小さい画面でも読めることを優先する
- 返事ではなるべく表を使わない（スマホで読みにくいため）。箇条書きで書く

## ファイルの役割

- `RapperRaise/` アプリ本体
  - `RapperRaiseApp.swift` 起動。キャラがまだなければ `CreateView`、あれば `ContentView`
  - `GameState.swift` セーブデータ（`SaveData`）と、ゲームの状態・処理のほぼ全部
  - `ContentView.swift` メイン画面。各ゲームへの入口
  - `Avatar.swift` `CustomizeView.swift` キャラの見た目と着せ替え
  - `Room.swift` `Room3D.swift` 部屋と模様替え（3D部分は `room3d.html`）
  - `Food.swift` ごはん。`growth` と `hunger` が増減する
  - `Rhyme.swift` `RhymeGameView.swift` `WordValidator.swift` 韻踏練習（お題データ・判定）
  - `CypherView.swift` + `cypher.html` サイファー（バトル）
  - `RhythmGameView.swift` + `rhythm.html` リズム練習（音に合わせてジャンプするランゲーム）
  - `CityView.swift` + `city.html` 街（会話・昼夕夜・ステージ地区）
  - `TalkLines.swift` 街の人のセリフ
  - `WallsView.swift` + `walls.html` 四面カベ。`walls.html` は自動で作るファイルなので直接直さない（元は `walls/`）
- `RapperWidget/` ホーム画面ウィジェット
- `Shared/WidgetSnapshot.swift` アプリとウィジェットの両方に入れるファイル（App Group で共有）
- `Icon/` アイコン画像

- `studio/` ゲームとは別の、縦型ショート動画を作る道具。`/short` で動く。使い方は `studio/README.md`、社員（エージェント）は `.claude/agents/`
- `walls/` 別ゲーム「四面カベ」。主人公目線で、5×5マスの相手を壁で閉じ込める。`index.html` 画面、`logic.js` ルールと相手の考え方（node でも動く）、`three.min.js` は編集しない。直したら `node tools/build-walls.mjs` でアプリ用の `RapperRaise/walls.html` を作り直し、`node tools/check-html.mjs` で確認

## しくみ（Swift と HTML のつなぎ方）

3D やアクションの画面は HTML + JavaScript を `WKWebView` で表示している。

- Swift → JS: コントローラの `run(js)` で `evaluateJavaScript`。読み込み前の命令はキューにためて `didFinish` で流す
- JS → Swift: `window.webkit.messageHandlers.<名前>.postMessage(...)`
  - 名前は `city` `battle` `rhythm` `layout` `walls` など。Swift 側の `userContentController.add(controller, name:)` と必ずそろえる
  - JS 側は `try { ... } catch (e) {}` で囲み、ブラウザ単体でも動くようにしておく
- HTML は `Bundle.main` から読むので、新しい HTML や素材を足したら Xcode のターゲットにも追加が必要（持ち主に伝える）

## 重要な注意

### 巨大な1行に気をつける
`city.html` の55行目と `room3d.html` の14行目は、three.js を埋め込んだ約60万文字の1行。`walls.html` と `walls/three.min.js` にも同じ行がある。
- `grep` や `cat` をそのまま HTML にかけない。出力が1MB を超えて作業が重くなる
- 検索するときは `grep -n ... | cut -c1-200` のように長さを切る
- HTML を読むときは Read で行範囲を指定し、その行を避ける
- その行は編集しない（three.js のライブラリ本体。ライセンスは `three-LICENSE.txt`）

### セーブデータを壊さない
`SaveData` は `Codable` で `UserDefaults` の `rapper-save-v2` に保存している。
- 項目を足すときは必ず初期値をつける（古いセーブを読めなくなるため）
- 項目の名前変更・削除・型変更はしない。どうしても必要なら移行処理を書く

### ウィジェット
`Shared/` のファイルを変えたらウィジェット側でもビルドが通るか考える。App Group の ID は `WidgetSnapshot.swift` の `groupID`。

## 確かめ方

この作業環境は Linux なので Swift のビルドはできない（Xcode が必要）。
- HTML を変えたら必ず実行: `node tools/check-html.mjs`（全 HTML の JavaScript の文法を確認）
- HTML の見た目や動きは Playwright（入っている）で開いてスクリーンショットを撮って確かめられる。iPhone 15 の大きさ（393×852）で見る
- Swift を変えたときは、使っている型・関数の名前が実在するかを `grep` で確かめ、`import`（`Combine` `WebKit` など）の抜けに注意する。過去に import 抜けでビルドエラーを出したことがある
- 確かめられなかったことは、そのまま持ち主に伝える

## コミット

- メッセージは日本語で、何ができるようになったかを1行で（例: 「街に出られるようにする（…）」）
- 作業ブランチにだけ push する
