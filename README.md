# admin-prompt-feeder

AI先生（ChatGPT・Gemini）に貼り付けるプロンプトを、演習ごとに順番に表示して、コピーできるようにする管理用のWebアプリです。学生向けの画面の名前は「AI先生を作るプロンプト集」です。

## 演習へのリンク

| 演習 | URL |
|---|---|
| 05 リアルタイム映像配信アプリの作成 | https://test-student-simulation.github.io/admin-prompt-feeder/?setup=vite-setup&prompt=peerjs-practice&project=peerjs-practice |
| 07 Geminiを使った質問応答アプリの作成 | https://test-student-simulation.github.io/admin-prompt-feeder/?setup=next-setup&prompt=gemini-practice&project=gemini-practice |
| 09 Supabaseによるログイン管理アプリの作成 | https://test-student-simulation.github.io/admin-prompt-feeder/?setup=next-setup&prompt=supabase-practice&project=supabase-practice |
| 11 Stripeによる決済アプリの作成 | https://test-student-simulation.github.io/admin-prompt-feeder/?setup=next-setup&prompt=stripe-practice&project=stripe-practice |

## 使い方（学生）

1. 演習のURLを開く。
2. **グループ1**（プロジェクトの準備）：ChatGPTで新しいチャットを開き、プロンプトをコピーして貼り付ける。AI先生の指示に従って最後まで進める。
3. **グループ2**（アプリを作る演習）：ChatGPTで**新しいチャット**を開き、上から順に1つずつコピーして貼り付ける。AI先生に「次のステップを貼ってください」と言われたら、次の行をコピーする。

## URLパラメータ

3つとも必須です。1つでも足りないと、エラーを表示します。

| パラメータ | 内容 | 例 |
|---|---|---|
| `setup` | グループ1のプロンプトのファイル名（`.md` は付けない） | `vite-setup`、`next-setup` |
| `prompt` | グループ2のプロンプトのファイル名（`.md` は付けない） | `peerjs-practice` |
| `project` | 学生が作るプロジェクト名。プロンプトの中の `{{PROJECT_NAME}}` が、この値に置き換わる | `peerjs-practice` |

使える文字は、英数字・ハイフン（`-`）・アンダースコア（`_`）だけです。

教員が試すときは、`project=master-supabase-practice` のように、手元のプロジェクト名を指定すれば同じプロンプトが使えます。

## プロンプトのファイル

`public/prompts/` に置きます。

| ファイル | 使う演習 | 種類 |
|---|---|---|
| `vite-setup.md` | 05 | グループ1（Vite + Tailwind + GitHub Pages） |
| `next-setup.md` | 07、09、11 | グループ1（Next.js + Vercel） |
| `peerjs-practice.md` | 05 | グループ2 |
| `gemini-practice.md` | 07 | グループ2 |
| `supabase-practice.md` | 09 | グループ2 |
| `stripe-practice.md` | 11 | グループ2 |

### 書き方のきまり

* **プロジェクト名**：直接書かず、`{{PROJECT_NAME}}` と書く。表示するときに、URLの `project` の値に置き換わる。
* **グループ1のファイル**：分割しない。ファイル全体が1つのプロンプトになる。
* **グループ2のファイル**：次の条件をすべて満たす `---` の行で分割され、1つずつ表の1行になる。
  * コードブロック（```` ``` ```` で囲まれた部分）の外にある
  * 行の中身が `---` だけ
  * 前後の行が空行
* グループ2の各行のタイトルは、その塊の最初の見出し（`#` で始まる行）になる。
* グループ2は、最初の塊（「はじめに」）を `#0` として番号を振る。ステップ1が `#1` になり、ステップ番号と揃う。
* 区切りの目的以外で `---` を使わない（見た目の区切り線にも使わない）。

### グループ2のプロンプトの構成（AI先生用）

* **はじめに**：AI先生の役割・絶対ルール・つまずき対応表など。演習のコードは入れない。
* **各ステップ**：冒頭にそのステップのルール、操作ごとに【断片】（学生に示すコード）、最後にAI先生専用の【答え】（そのステップ完了時のファイル全文）。
* AI先生には「いちばん最近貼られたステップのコードだけを使う」「断片を1文字も変えない」と指示している。無料版のAIでも、長い会話で要約されてコードが崩れないようにするため。

## 画面と進捗

* グループごとに表で表示し、見出しをクリックすると開閉できる。初めて開いたとき、未着手の行や作業中の行があるグループは開き、それ以外は閉じる。
* 行の状態は「未着手」「コピー済」の2つ。最後にコピーした行が「作業中」（太字）になり、それ以外のコピー済の行は薄い灰色になる。
* 「詳細」で、コピーされる全文を確認できる。
* 進捗はブラウザの localStorage に保存する（保存場所は `prompt` と `project` の組み合わせごと）。右上の「進捗をクリア」で、今開いている演習の進捗だけを消す。
* 行の識別子はファイルの中の順番から作るので、プロンプトの途中に塊を追加・削除すると、それより後ろの進捗がずれる。授業中に差し替えたときは、学生に「進捗をクリア」を押してもらう。

## 新しい演習を追加するとき

1. `public/prompts/` に、グループ2のプロンプトのファイル（例：`stripe-practice.md`）を置く。
2. 新しいグループ1のファイルを作った場合は、`src/lib/loadPrompts.ts` の `SETUP_TITLES` に表示名を1行追加する（追加しなければ、ファイル名がそのまま表示される）。
3. この README の「演習へのリンク」に URL を追加する。
4. GitHubへプッシュすると、GitHub Actions で GitHub Pages に公開される。

## 開発

* Vite + React + TypeScript + Tailwind CSS v4
* ローカル：`npm run dev` → `http://localhost:5173/admin-prompt-feeder/?setup=…&prompt=…&project=…`
* 公開：`main` にプッシュすると、`.github/workflows/deploy.yml` でビルドして GitHub Pages に公開する（Settings → Pages の Source は GitHub Actions）。
* `vite.config.ts` の `base` は `/admin-prompt-feeder/`。

### 主なファイル

| ファイル | 役割 |
|---|---|
| `src/lib/params.ts` | URLパラメータの取得とチェック |
| `src/lib/loadPrompts.ts` | プロンプトのファイルの読み込みと `{{PROJECT_NAME}}` の置き換え |
| `src/lib/splitPrompt.ts` | `---` での分割と、タイトルの取り出し |
| `src/lib/storage.ts` | localStorage の読み書き |
| `src/hooks/useProgress.ts` | 進捗（コピー済・作業中）の管理 |
| `src/components/` | ヘッダー、グループ（表）、行、詳細のダイアログ、トースト |
