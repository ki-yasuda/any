# D0001 漢字データスキーマ設計

## 概要

漢字書き取り練習プリント生成に必要なデータ構造と、各学年のJSONファイル仕様を定義する。

## ファイル構成

```
src/data/
├── grade1.json
├── grade2.json
├── grade3.json
├── grade4.json
├── grade5.json   ← MVP: 最初に作成
├── grade6.json
└── index.ts      ← 全グレードデータを統合するエントリポイント
```

## JSONスキーマ

### ファイル全体の構造

```json
{
  "grade": 5,
  "total": 193,
  "entries": [
    { ...KanjiEntry },
    ...
  ]
}
```

### KanjiEntry

```typescript
{
  "kanji": "圧",           // 漢字1文字
  "grade": 5,              // 学年 (1-6)
  "on": ["アツ"],           // 音読み（送り仮名区切り `.` なし）
  "kun": ["お.す"],         // 訓読み（`.` より後が送りがな）
  "stroke_count": 5,       // 画数
  "vocabulary": [
    { ...VocabItem },
    ...
  ]
}
```

### VocabItem

```typescript
{
  "id": "5-atsu-atsuryoku",  // グローバルユニークID: {grade}-{kanji_reading}-{word_reading}
  "word": "圧力",              // 語彙（漢字表記）
  "parts": [                  // 漢字パーツの分解（ルビ表示用）
    { "kanji": "圧", "reading": "あつ" },
    { "kanji": "力", "reading": "りょく" }
  ],
  "okurigana": "",            // 送りがな。なければ空文字列。
                              // 例: 「移動する」→ "する", 「易しい」→ "しい"
  "before": "",               // 例文の前半テキスト（空の場合もあり）
  "after": "が高い。"          // 例文の後半テキスト
}
```

### VocabItem の例

#### パターン1: 名詞熟語（送りがななし）

```json
{
  "id": "5-atsu-atsuryoku",
  "word": "圧力",
  "parts": [
    { "kanji": "圧", "reading": "あつ" },
    { "kanji": "力", "reading": "りょく" }
  ],
  "okurigana": "",
  "before": "",
  "after": "が高い。"
}
```

プリント表示（問題用）:
```
　　　が高い。
□□
あつりょく
```

#### パターン2: 動詞（送りがなあり）

```json
{
  "id": "5-i-ido",
  "word": "移動",
  "parts": [
    { "kanji": "移", "reading": "い" },
    { "kanji": "動", "reading": "どう" }
  ],
  "okurigana": "する",
  "before": "教室へ",
  "after": ""
}
```

プリント表示（問題用）:
```
教室へ
□□（する）。
いどう
```

#### パターン3: 形容詞（送りがなあり）

```json
{
  "id": "5-yasa-yasashii",
  "word": "易",
  "parts": [
    { "kanji": "易", "reading": "やさ" }
  ],
  "okurigana": "しい",
  "before": "",
  "after": "問題。"
}
```

プリント表示（問題用）:
```
□（しい）問題。
やさ
```

## データ品質基準

1. **語彙の難易度**: 例文のひらがな部分は指定学年以下の語彙を使用する
2. **例文の長さ**: before + after 合計が日本語20文字以内（レイアウト収まり確保）
3. **語彙数**: 各漢字につき最低2件、推奨3件
4. **重複禁止**: 同一の word + okurigana の組み合わせは1エントリのみ

## MVPデータセット（5年生）

サンプルPDF（添付）から抽出した語彙を優先的に収録する。

### サンプルPDFから抽出した語彙の一部

| 漢字 | 語彙 | 読み | 例文 |
|------|------|------|------|
| 圧 | 圧力 | あつりょく | ___が高い。 |
| 移 | 移動 | いどう | 教室へ___する。 |
| 液 | 液体 | えきたい | ___をこぼす。 |
| 永 | 永遠 | えいえん | ___に続く。 |
| 営 | 営業時間 | えいぎょうじかん | ___。 |
| 演 | 演技 | えんぎ | オーバーにする役者。___する。 |
| 応 | 応対 | おうたい | ていねいな___。 |
| 往 | 往復 | おうふく | 学校と家を___する。 |
| 可 | 可決 | かけつ | 法案が___される。 |
| 仮 | 仮面 | かめん | ___をつける。 |

（全193字分は `src/data/grade5.json` に収録）

## index.ts インターフェース

```typescript
export function getKanjiByGrade(grade: number): KanjiEntry[]
export function getKanjiEntry(kanji: string): KanjiEntry | undefined
export function getAllVocab(grade: number): VocabItem[]
export function getRandomVocab(grade: number, count: number): VocabItem[]
export function getVocabForKanji(kanji: string): VocabItem[]
```
