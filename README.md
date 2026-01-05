# React Native + Expo タスク管理アプリ

React NativeとExpo SDK54で構築されたシンプルで拡張しやすいタスク管理アプリです。

## 機能

- ✅ タスクの追加・削除・完了状態の切り替え
- 🔍 タスクの検索機能
- 💾 ローカルストレージによるデータ永続化
- 📱 iOS、Android、Webで動作

## セットアップ

### 必要な環境

- Node.js (v18以上推奨)
- npm または yarn
- Expo CLI

### インストール

```bash
npm install
```

### 実行

```bash
# 開発サーバーを起動
npm start

# iOSシミュレーターで実行
npm run ios

# Androidエミュレーターで実行
npm run android

# Webブラウザで実行
npm run web
```

## プロジェクト構造

```
.
├── App.tsx                 # メインアプリコンポーネント
├── context/
│   └── TaskContext.tsx     # タスク管理のコンテキスト
├── screens/
│   └── TodoScreen.tsx      # メイン画面
├── components/
│   ├── TaskInput.tsx       # タスク入力コンポーネント
│   ├── SearchBar.tsx       # 検索バーコンポーネント
│   ├── TaskList.tsx        # タスクリストコンポーネント
│   └── TaskItem.tsx        # タスクアイテムコンポーネント
└── types/
    └── Task.ts             # タスクの型定義
```

## 技術スタック

- React Native 0.76.5
- Expo SDK 54
- TypeScript
- AsyncStorage (データ永続化)
- React Context API (状態管理)

## 拡張のヒント

このアプリは拡張しやすい設計になっています：

1. **新しい機能の追加**: `TaskContext.tsx`に新しいメソッドを追加
2. **UIのカスタマイズ**: 各コンポーネントのスタイルを変更
3. **機能の追加**: 新しいコンポーネントを`components/`フォルダに追加
4. **データベース統合**: AsyncStorageの代わりにFirebaseやSupabaseなどを使用可能


