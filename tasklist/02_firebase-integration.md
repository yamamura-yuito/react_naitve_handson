# ② Firebase 統合（Expo / SDK54）

## 概要
このアプリは現在 **AsyncStorage** によるローカル永続化です。Firebase 統合では、主に以下を目的として導入します。
- **Firestore** にタスクを保存して端末間で同期できるようにする
- （必要なら）**Firebase Auth** を追加してユーザーごとにデータを分離する

Expo（Managed）構成では、まずは **Firebase JS SDK（`firebase`）** を使うのが最小構成で安全です（`google-services.json`/`GoogleService-Info.plist` を必須にしない導入が可能）。

## 前提（最初に決める）
- **データの持ち方**
  - 例: `tasks` コレクションにタスクを保存（ユーザー対応するなら `users/{uid}/tasks`）
- **認証の有無**
  - まずは無しでも可（ただしセキュリティルールは慎重に）
- **アプリID**
  - `app.json` の `ios.bundleIdentifier` / `android.package` は現状 `com.todoapp` なので、Firebase/ストア運用のためにも **ユニークなIDへ変更**してください（例: `com.yourcompany.todoapp`）。

## 手順（Firebase Console 側）
### 1) Firebase プロジェクト作成
- Firebase Console →「プロジェクトを追加」
- Google Analytics は必要に応じて（まずはOFFでもOK）

### 2) Firestore を有効化
- 「Firestore Database」→「データベースの作成」
- まずはテストモードで開始しても良いが、後で必ずルールを締める

### 3)（任意）Auth を有効化
- 「Authentication」→「始める」
- 例: 匿名認証 / メール認証 / Google など（要件に合わせる）

### 4) Web アプリを追加して設定値を取得（JS SDK 用）
- プロジェクト設定 →「マイアプリ」→ Web（`</>`）を追加
- 表示される `firebaseConfig`（apiKey等）を控える

## 手順（アプリ側：最小導入 / Firebase JS SDK）
### 1) 依存関係を追加

```bash
npm i firebase
```

### 2) 設定値を環境変数で管理（推奨）
Expo では `EXPO_PUBLIC_` プレフィックスの環境変数が扱いやすいです。

例: `.env`（コミットしない）

```env
EXPO_PUBLIC_FIREBASE_API_KEY=xxxx
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=xxxx
EXPO_PUBLIC_FIREBASE_PROJECT_ID=xxxx
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=xxxx
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=xxxx
EXPO_PUBLIC_FIREBASE_APP_ID=xxxx
```

`.gitignore` に `.env` を追加してください（未追加の場合）。

### 3) Firebase 初期化モジュールを作成
例: `src/lib/firebase.ts` などを作り、以下を用意します。
- `initializeApp`
- Firestore: `getFirestore`
- （任意）Auth: `getAuth`

※ コードはプロジェクト方針（フォルダ構成）に合わせて配置してください。

### 4) Task 永続化を Firestore へ置換
現状は `context/TaskContext.tsx` が中心なので、以下の置換を行う想定です。
- **初期ロード**: Firestore から取得
  - 例: `onSnapshot` で購読してリアルタイム同期
- **追加/更新/削除**: Firestore の `addDoc` / `updateDoc` / `deleteDoc` に置換
- **検索**: いまのローカル検索のままでもOK（件数が増えるならクエリへ移行）

### 5) データモデル例（Firestore）
コレクション: `tasks`
- `title`: string
- `completed`: boolean
- `createdAt`: server timestamp

ユーザー分離するなら:
- `users/{uid}/tasks/{taskId}`

## セキュリティルール（重要）
Auth無しで公開すると、誰でも読み書き可能になりがちです。最初にテストしてから、必ず要件に合わせて締めます。

例（ユーザー分離する場合の考え方）:
- `users/{uid}/tasks` は「本人（`request.auth.uid == uid`）のみ」読み書き可能

## （任意）RN Firebase（@react-native-firebase）を使いたい場合
Analytics / Crashlytics / FCM など **ネイティブ依存が強い**場合は `@react-native-firebase/*` を検討します。  
この場合は通常、Expo Managed のままでは完結せず、以下が必要になります。
- `npx expo prebuild`（または Dev Client）
- iOS/Android のネイティブ設定（`GoogleService-Info.plist` / `google-services.json`）
- EAS Build でのビルド設定調整

まずは Firestore/Auth 目的なら **Firebase JS SDK ルート**から始めるのがおすすめです。

## 動作確認チェックリスト
- アプリ起動時に Firestore からタスクが読み込める
- 追加/完了切り替え/削除が Firestore に反映される
- 端末を変えても（または再起動しても）同じデータが表示される
- セキュリティルールが要件通り（少なくとも公開書き込みになっていない）


