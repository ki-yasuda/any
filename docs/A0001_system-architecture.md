# A0001 システムアーキテクチャ設計

## 概要

漢字書き取り練習プリント自動生成PWAのシステム構成。フロントエンドのみ（バックエンドなし）で完結するクライアントサイドアプリ。

## アーキテクチャ概要図

```
ユーザー（スマホ/PC）
  │
  ▼
ブラウザ (Chrome / Safari / Firefox)
  │
  ├── React SPA（PWA）
  │     ├── UI Layer（コンポーネント）
  │     ├── Logic Layer（hooks / utils）
  │     └── Data Layer（静的JSONバンドル）
  │
  └── ブラウザ印刷API（window.print()）
       └── A4縦書きPDF
```

## ディレクトリ構成

```
kanji-print/
├── public/
│   ├── manifest.json          PWAマニフェスト
│   └── icons/                 アプリアイコン
│
├── src/
│   ├── types/
│   │   └── index.ts           全型定義（KanjiEntry, VocabItem等）
│   │
│   ├── data/
│   │   ├── grade1.json        1年生データ（Phase 2）
│   │   ├── grade2.json        2年生データ（Phase 2）
│   │   ├── grade3.json        3年生データ（Phase 2）
│   │   ├── grade4.json        4年生データ（Phase 2）
│   │   ├── grade5.json        5年生データ（MVP Phase 1）
│   │   ├── grade6.json        6年生データ（Phase 2）
│   │   └── index.ts           データアクセス関数
│   │
│   ├── hooks/
│   │   ├── useKanjiData.ts    学年データの読み込み
│   │   └── useWorksheet.ts    問題生成ロジック
│   │
│   ├── utils/
│   │   └── worksheetGenerator.ts  ランダム選択・シャッフル
│   │
│   ├── components/
│   │   ├── GradeSelector.tsx
│   │   ├── KanjiPicker.tsx
│   │   ├── WorksheetPreview.tsx
│   │   ├── PrintLayout.tsx        印刷専用コンポーネント
│   │   └── WorksheetItem.tsx      問題1件分のコンポーネント
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css                  Tailwind + 印刷CSS
│
├── tests/
│   ├── utils/
│   │   └── worksheetGenerator.test.ts
│   ├── hooks/
│   │   └── useWorksheet.test.ts
│   └── data/
│       └── grade5.test.ts         データバリデーションテスト
│
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## コンポーネント関係図

```
App
├── GradeSelector          学年選択（ステップ1）
├── KanjiPicker            漢字選択（ステップ2、任意）
└── WorksheetPreview       プレビュー（ステップ3）
    ├── [問題切り替えUI]
    └── PrintLayout        印刷用レイアウト（@media printで表示制御）
        └── WorksheetItem × 18  各問題
```

## 状態管理

ライブラリなし（React useState/useReducer）で管理可能なスコープ。

```typescript
// App の状態
type AppState = {
  step: 'grade' | 'picker' | 'preview';
  selectedGrade: number | null;
  mode: 'random' | 'custom';
  selectedKanji: string[];        // 漢字ピッカーで選択したもの
  worksheetItems: WorksheetItem[]; // 生成済みの問題リスト
  printMode: 'question' | 'answer';
};
```

## 印刷の仕組み

```
ユーザーが [印刷する] をクリック
  │
  ▼
window.print() 呼び出し
  │
  ├── @media print CSS が適用される
  │     ├── UIナビゲーション → display:none
  │     ├── PrintLayout → 表示
  │     ├── ページ1: 問題用（□が空白）
  │     └── ページ2: 答え合わせ用（□に漢字）
  │
  └── ブラウザの印刷ダイアログ
        └── PDF保存 or 物理プリンター
```

## PWA設定

- `registerType: 'autoUpdate'`
- `strategies: 'generateSW'`
- キャッシュ対象: 全静的アセット + JSONデータ
- オフライン対応: データ同梱なのでオフラインでも動作する

## 技術スタック一覧

| 要素 | パッケージ | バージョン |
|------|-----------|-----------|
| UIフレームワーク | react | 19.x |
| 型 | typescript | 5.x |
| ビルド | vite | 6.x |
| PWA | vite-plugin-pwa | 1.x |
| スタイル | tailwindcss | 4.x |
| テスト | vitest | 3.x |
| テスト（DOM） | @testing-library/react | 16.x |
