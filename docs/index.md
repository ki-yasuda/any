# 設計資料インデックス台帳

## 管理ルール

- 設計資料を新規作成する際は、このファイルにエントリを追加すること
- インデックス形式: `[A-Z][0001-9999]`（カテゴリ英字1文字 + 連番4桁）
- カテゴリ定義は `.claude/rules/file-indexing.md` を参照

## カテゴリ一覧

| プレフィックス | カテゴリ |
|---|---|
| A | Architecture（アーキテクチャ設計） |
| B | Backend（バックエンド設計） |
| C | Component（コンポーネント設計） |
| D | Data（データモデル設計） |
| E | External（外部連携設計） |
| F | Frontend（フロントエンド設計） |
| G | General（汎用設計資料） |
| S | Specification（機能仕様書） |
| T | Test（テスト設計） |

## 台帳

| インデックス | ファイル名 | 概要 | 作成日 |
|---|---|---|---|
| A0001 | A0001_system-architecture.md | システムアーキテクチャ設計（PWA構成・ディレクトリ） | 2026-05-23 |
| D0001 | D0001_kanji-data-schema.md | 漢字データスキーマ設計（KanjiEntry/VocabItem） | 2026-05-23 |
| F0001 | F0001_worksheet-layout-design.md | ワークシートレイアウト設計（縦書きA4・CSS方針） | 2026-05-23 |
| S0001 | S0001_kanji-print-generator-spec.md | 漢字書き取り練習プリント自動生成アプリ 機能仕様書 | 2026-05-23 |
