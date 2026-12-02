# 医食の鮨職人の弟子募集

島田祐輔氏の弟子・暖簾分け募集LPの確認版です。御招待状の黒・生成り・金を基調に、承認済みのファーストビューと構成を実装しています。

## ローカル表示

このフォルダで `python3 -m http.server 4175 --bind 127.0.0.1` を実行し、`http://127.0.0.1:4175` を開きます。ビルド・パッケージのインストールは不要です。

## 構成

- `index.html`: LP本文、動画、相談案内
- `styles.css`: レスポンシブ表示
- `script.js`: スクロールに応じた写真の登場、タブを離れたときの動画停止
- `assets/IMG_*.JPG`: 提供された原本写真14枚
- `assets/寿司職人の弟子.mp4`: 提供された動画
- `assets/web/`: 原本から作成した軽量な表示用画像と動画ポスター

フォントは `assets/fonts/` に同梱しています。募集見出しは Kaisei Tokumin Bold、本文は Shippori Mincho Regular、見出し・金文字は Shippori Mincho SemiBold です。いずれも Google Fonts の公開配布元から本文で使用する文字を含む WOFF2 を取得しました。SIL Open Font License 1.1 のライセンスと著作権表示も同梱しています。本文に文字を追加する場合はフォントの収録文字も更新します。

- [Kaisei Tokumin 配布元・ライセンス](https://github.com/google/fonts/tree/main/ofl/kaiseitokumin)
- [Shippori Mincho 配布元・ライセンス](https://github.com/google/fonts/tree/main/ofl/shipporimincho)

閲覧時の外部フォント通信や解析タグはありません。端末の「視差効果を減らす」設定では登場・浮遊アニメーションを停止し、すべての内容を表示します。JavaScriptが無効でも写真を表示します。

## 写真の割り当て

原本14枚をそれぞれ1箇所に配置しています。動画ポスターは動画からのフレームです。

| 原本 | 表示用画像 | 配置 |
| --- | --- | --- |
| IMG_2663.JPG | hero-sushi.webp | FV |
| IMG_2660.JPG | dish-seasonal.webp | 料理コラージュ |
| IMG_2665.JPG | dish-warm.webp | 料理コラージュ |
| IMG_2666.JPG | dish-glass.webp | 料理コラージュ |
| IMG_2668.JPG | dish-dessert.webp | 料理コラージュ |
| IMG_2671.JPG | dish-tuna.webp | 料理コラージュ |
| IMG_2672.JPG | herbs.webp | バリでの調理 |
| IMG_2673.JPG | spices.webp | 香辛料 |
| IMG_2674.JPG | spice-shop.webp | バリの香辛料店 |
| IMG_2670.JPG | chef.webp | 職人紹介 |
| IMG_2669.JPG | preparation.webp | 仕込み |
| IMG_2667.JPG | service.webp | 接客 |
| IMG_2662.JPG | learning.webp | 技を学ぶ |
| IMG_2661.JPG | smile.webp | 仲間への招待 |

FVは「医食の鮨職人の」「弟子募集中」「あと2名限定」の順で表示します。本文の `.phrase` は意味のまとまりを保つための改行単位です。

## 確認版の状態

フォームは未作成です。「相談のお申込みはこちら」ボタンは無効化され、送信・個人情報収集・外部サイトへの遷移はしません。接続先決定後に有効化します。

GitHub Pagesの公開URL: https://gindokeidd-lab.github.io/sushi-shokunin-no-deshi/

GitHubリポジトリは公開です。`main` ブランチ直下を公開元に設定しており、更新をpushするとGitHub Pagesが再公開します。写真・動画・コード・変更履歴も公開されています。

「あと2名限定」は募集時点の指定内容です。一般公開前に募集状況を確認してください。3年で月商100万円などの数値は本人の実績であり、参加者の成果を保証するものではありません。
