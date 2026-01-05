# ① EAS Update（OTA配信）手順（Expo / SDK54）

## 概要
Expo アプリの JavaScript/アセット更新を **EAS Update（OTA配信）** で配布する手順です。  
※ ネイティブ変更（例: 新しいネイティブ依存を追加、権限設定変更など）は OTA では反映できないため、その場合は別途ビルドが必要です（本資料のスコープ外）。

## 前提（最初に確認）
- **Expo アカウント**を持っている（`eas login` できる）
- `eas-cli` を使える
- **アプリIDがユニーク**になっている
  - 現状 `app.json` は `ios.bundleIdentifier` / `android.package` が `com.todoapp` なので、そのままだとストア提出で問題になります。必ず自分のドメインに合わせたIDへ変更してください（例: `com.yourcompany.todoapp`）。

## 手順
### 1) EAS CLI を入れる

```bash
npm i -g eas-cli
```

確認：

```bash
eas --version
```

### 2) Expoにログイン
`expo login` でも `eas login` でもOKです（どちらもExpoアカウントでログインします）。

```bash
expo login
```

### 3) EAS 初期化（初回のみ）
プロジェクトを expo.dev（EAS）と紐づけます。

```bash
eas init
```

補足：
- 実行により、プロジェクトがEASに紐づきます
- `eas.json` が作成される場合があります（環境や選択肢による）

### 4)（推奨）`app.json` のアプリIDをユニークにする
`app.json` の下記を自分用に変更します。
- `expo.ios.bundleIdentifier`
- `expo.android.package`

例（イメージ）:
- iOS: `com.yourcompany.todoapp`
- Android: `com.yourcompany.todoapp`

### 5) ローカルで確認
開発中の動作確認として、まずは Expo Go で起動できる状態を確認します。

```bash
expo start
```

※ 重要：EAS Update（OTA配信）が「適用」されるのは、基本的に **ビルド済みアプリ（Development Build/配布ビルド）** です。Expo Go は動作確認には便利ですが、OTA配信の適用先としては前提が異なります。

### 6)（初回のみ推奨）EAS Update を使えるように設定
`expo-updates` の導入と設定を自動で行います。

```bash
eas update:configure
```

### 7) パブリッシュ（＝EAS Update）
変更をOTA配信します。

```bash
eas update
```

よく使うオプション例：

```bash
# ブランチ指定
eas update --branch production

# メッセージ付き
eas update --message "Fix: completed toggle"
```

## よくある詰まりポイント
- **`com.todoapp` のまま**運用しようとして後で詰む（必ずユニークなIDにする）
- `eas update` が「設定不足」で失敗する  
  - まず `eas update:configure` を実行する
- OTAで反映されない変更を含めてしまう  
  - ネイティブ変更は OTA 対象外（別途ビルドが必要）


