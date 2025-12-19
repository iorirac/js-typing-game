# JS Typing Game

React + TypeScript で作られた JavaScript 学習用タイピングゲームです。

## 起動方法

必要な環境: Node.js (v18推奨)

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

ブラウザで `http://localhost:5173` (または表示されるURL) にアクセスしてください。

## 機能

- **Start画面**: カテゴリ・難易度選択、復習モード切替
- **Game画面**: 
  - JSコードのタイピング (正誤ハイライト)
  - 解説パネル (要点・よくあるミス)
  - 統計情報 (WPM, 正確率, 残り時間)
  - コントロール (ヒント, スキップ, テーマ切替)
- **Result画面**: 結果表示、ベストスコア保存
- **ローカル保存**: テーマ設定、ベストスコア、苦手問題データは `localStorage` に保存されます。

## 技術スタック

- React + TypeScript
- CSS Modules / CSS Variables (No external UI libraries)
- Vite
