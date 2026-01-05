# ① EAS アップロード手順（Expo / SDK54）

## 概要
Expo アプリを **EAS Build** でクラウドビルドし、生成された成果物（Android: `.aab` / iOS: `.ipa`）を **Google Play / App Store Connect** へアップロード（提出）する手順です。  
このリポジトリは現状 `eas.json` が無いので、**初回は EAS の初期化（`eas build:configure`）から**行います。

## 前提（最初に確認）
- **Expo アカウント**を持っている（`eas login` できる）
- `eas-cli` を使える
- **Android**: Google Play Console アカウント（有料）を作成済み
- **iOS**: Apple Developer Program（有料）加入済み、App Store Connect を使える
- **アプリIDがユニーク**になっている
  - 現状 `app.json` は `ios.bundleIdentifier` / `android.package` が `com.todoapp` なので、そのままだとストア提出で問題になります。必ず自分のドメインに合わせたIDへ変更してください（例: `com.yourcompany.todoapp`）。

## 手順（共通：EAS 初期化〜ビルド）
### 1) `eas-cli` をインストール
グローバル or npx どちらでもOKです。

```bash
npm i -g eas-cli
```

### 2) Expo にログイン

```bash
eas login
```

### 3) EAS 設定を生成（`eas.json` を作る）
対話式で `eas.json` が作成されます。

```bash
eas build:configure
```

### 4)（推奨）`app.json` のアプリIDをユニークにする
`app.json` の下記を自分用に変更します。
- `expo.ios.bundleIdentifier`
- `expo.android.package`

例（イメージ）:
- iOS: `com.yourcompany.todoapp`
- Android: `com.yourcompany.todoapp`

### 5) ビルド（Android / iOS）
`production` プロファイルが `eas.json` に存在する想定です（無い場合は `preview` でも可）。

```bash
# Android（AAB）
eas build -p android --profile production

# iOS（IPA）
eas build -p ios --profile production
```

ビルド完了後、コンソールに **成果物ダウンロードURL** が表示されます（EASの画面からも取得できます）。

## 手順（Android：Google Play にアップロード）
### 1) Play Console でアプリ作成
- 「すべてのアプリ」→「アプリを作成」
- アプリ名、言語、アプリ/ゲーム、無料/有料などを設定

### 2) 内部テスト（推奨）へ AAB をアップロード
- 「テスト」→「内部テスト」→「新しいリリースを作成」
- EAS で作成した `.aab` をアップロード
- リリースを保存→審査/公開（内部テストなら反映が早い）

### 3) 本番公開へ進める
内部テストで問題が無ければ
- 「本番環境」→「新しいリリースを作成」
へ昇格して公開します。

## 手順（iOS：App Store Connect にアップロード）
### 1) App Store Connect でアプリ作成
- 「マイApp」→「＋」→「新規App」
- Bundle ID（`app.json` の `ios.bundleIdentifier` と一致）が必要です

### 2) EAS Submit でアップロード（推奨）
初回は Apple 側の認証情報入力が必要になる場合があります。

```bash
eas submit -p ios --latest
```

### 3) TestFlight 配布（推奨）→審査→公開
- App Store Connect → TestFlight でビルドを配布
- 問題が無ければ App Store 提出へ進めます

## よくある詰まりポイント
- **`com.todoapp` のまま**提出しようとして失敗する（必ずユニークなIDにする）
- iOS: 証明書/プロビジョニング周りで止まる  
  - 迷ったらまずは EAS の自動管理（提示される選択肢）を使う
- Android: Play Console の初期設定（アプリ内容の入力）が未完了で提出できない  
  - ストア情報・コンテンツレーティング・プライバシーポリシー等が必要


