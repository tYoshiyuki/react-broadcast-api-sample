# React Broadcast API Sample

Broadcast Channel APIを使用してブラウザの複数タブ間でリアルタイムに通信・データ同期するReactアプリケーションのサンプル実装です。

## 📋 プロジェクト概要

このプロジェクトは、Broadcast Channel APIの実践的な使用例を示しています。複数のタブでアプリケーションを開いた場合、一つのタブで実行した更新を他のすべてのタブに即座に通知できます。

### 主な機能

- **マルチタブ通信**: Broadcast Channel APIを使用した複数タブ間の双方向通信
- **自動同期**: タブ間でのデータ同期をリアルタイムで実現
- **カスタムフック**: `useBroadcast` フックで簡単に通信機能を実装
- **UI フィードバック**: 他のタブからの更新通知をモーダルで表示

## 🚀 クイックスタート

### インストール

```bash
npm install
```

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで表示されるURLにアクセスしてください。

### ビルド

```bash
npm run build
```

### ESLint チェック

```bash
npm lint
```

## 📁 プロジェクト構成

```
src/
├── App.jsx              # メインアプリケーションコンポーネント
├── hooks/
│   └── useBroadcast.js  # Broadcast Channel APIを扱うカスタムフック
├── App.css              # アプリケーションスタイル
├── index.css            # グローバルスタイル
└── main.jsx             # エントリーポイント
```

## 🔧 使用方法

### 基本的な使用例

```javascript
import { useBroadcast } from './hooks/useBroadcast';

function App() {
  const { receivedData, send } = useBroadcast('channel_name');

  const handleSend = () => {
    send({ type: 'MESSAGE', data: 'Hello from another tab!' });
  };

  return (
    <div>
      <button onClick={handleSend}>メッセージ送信</button>
      {receivedData && <p>受信: {JSON.stringify(receivedData)}</p>}
    </div>
  );
}
```

### useBroadcast フック

**パラメータ:**
- `channelName` (string): 通信に使用するチャンネル名

**戻り値:**
- `receivedData`: 受信したデータ（初期値: null）
- `send(data)`: メッセージを送信する関数

## 🧪 動作確認

1. `npm run dev` でアプリケーションを起動
2. ブラウザで同じURLを複数のタブで開く
3. 一つのタブで「このタブで更新を実行」ボタンをクリック
4. 他のタブにモーダルが表示されて更新を通知する

## 📌 使用技術

- **React**: 19.2.5
- **Vite**: 8.0.10
- **Broadcast Channel API**: ブラウザネイティブAPI
