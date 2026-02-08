<div align="center">

# OCD Support

**強迫性障害(OCD)の自己管理をサポートする Web アプリケーション**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3FCF8E?logo=supabase)](https://supabase.com/)

<br />

<img src="https://img.shields.io/badge/ERP-曝露反応妨害法-5f9681" alt="ERP" />
<img src="https://img.shields.io/badge/CBT-認知行動療法-5f9681" alt="CBT" />
<img src="https://img.shields.io/badge/Mood_Tracking-気分追跡-5f9681" alt="Mood Tracking" />

</div>

<br />

## 概要

**OCD Support** は、強迫性障害（OCD）を抱える方の日常的な自己管理を支援する Web アプリケーションです。

エビデンスに基づいた治療手法である **ERP（曝露反応妨害法）** や **CBT（認知行動療法）** のセルフワークをデジタル化し、気分・不安度の推移を可視化することで、ユーザーが自身の状態を客観的に把握し、回復のプロセスを実感できるようにします。

### なぜこのアプリを作ったのか

OCD の治療には継続的なセルフモニタリングが不可欠ですが、紙ベースの記録は手間がかかり続かないことが多いです。本アプリはスマートフォンやPCからいつでも手軽に記録・振り返りができる環境を提供し、治療への取り組みを習慣化することを目指しています。

<br />

## 主な機能

### 1. ERP トラッカー（曝露反応妨害法）

OCD 治療の中核となる ERP 課題を管理する機能です。

- 曝露課題の作成と予想不安度（SUD: 0〜100）の設定
- 各セッションでの実際の不安度を記録
- **Area チャートで不安度の推移（馴化）を可視化**
- 予想不安度 vs 実際の不安度の比較

### 2. 思考記録（認知行動療法）

侵入思考に対する認知再構成を行う CBT ワークシートです。

- 侵入思考・感情・不安度の記録
- **10 種類の認知の歪み**から該当するものを選択
  - 破局的思考 / 白黒思考 / 読心術 / 予言 / 過度の一般化 / べき思考 / レッテル貼り / 拡大解釈 / 感情的推論 / 個人化
- 合理的な反論（リフレーミング）の練習
- 過去の記録一覧と振り返り

### 3. 気分トラッカー

日々の不安レベルと気分をトラッキングする機能です。

- 不安度（0〜10）と気分（5 段階）のスライダー入力
- 自由記述メモの追加
- **30 日間の推移を Line チャートで可視化**
- 記録の編集・削除

### 4. 強迫行為ログ

強迫行為の頻度を記録し、パターンを把握する機能です。

- カスタム強迫行為タイプの作成
- ワンタップでカウントアップ / ダウン
- **7 日間の頻度推移を Bar チャートで可視化**

### 5. 呼吸エクササイズ

不安が高まった時に使えるガイド付き呼吸法です。

- **4-7-8 呼吸法** — 吸う(4秒)→ 止める(7秒)→ 吐く(8秒)
- **ボックス呼吸法** — 吸う(4秒)→ 止める(4秒)→ 吐く(4秒)→ 止める(4秒)
- リアルタイムのアニメーションによる視覚フィードバック
- サイクル数のカウントと完了表示

### 6. ダッシュボード

ユーザーの活動を一覧で確認できるホーム画面です。

- 最新の気分・不安度サマリー
- ERP 課題の進捗状況
- 7 日間の不安度トレンドグラフ
- 各機能へのクイックアクセス
- 初回利用時のオンボーディング

<br />

## 技術スタック

| カテゴリ | 技術 |
|----------|------|
| **フレームワーク** | Next.js 16 (App Router) |
| **言語** | TypeScript 5 |
| **UI ライブラリ** | React 19 |
| **スタイリング** | Tailwind CSS v4 |
| **データベース** | Supabase (PostgreSQL) |
| **認証** | Supabase Auth (Email/Password) |
| **データ可視化** | Recharts 3 |
| **日付処理** | date-fns 4 (Japanese locale) |
| **フォント** | Geist Sans / Noto Sans JP |

<br />

## アーキテクチャ

```
┌─────────────────────────────────────────────────────────┐
│                      Client (Browser)                   │
│  ┌───────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │  React 19  │  │ Tailwind CSS │  │    Recharts      │  │
│  │  (CSR/SSR) │  │   v4         │  │  (Charts)        │  │
│  └─────┬─────┘  └──────────────┘  └──────────────────┘  │
│        │                                                 │
│  ┌─────┴─────────────────────────────────────────────┐   │
│  │              Next.js 16 App Router                │   │
│  │  ┌──────────┐  ┌───────────┐  ┌───────────────┐   │   │
│  │  │  Server   │  │  Client   │  │  Middleware    │   │   │
│  │  │Components │  │Components │  │  (Auth Guard)  │   │   │
│  │  └──────────┘  └───────────┘  └───────────────┘   │   │
│  └─────┬─────────────────────────────────────────────┘   │
└────────┼────────────────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────────────────────┐
│                     Supabase                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │  Auth         │  │  PostgreSQL  │  │  Row Level   │   │
│  │  (Email/PW)   │  │  Database    │  │  Security    │   │
│  └──────────────┘  └──────────────┘  └──────────────┘   │
└─────────────────────────────────────────────────────────┘
```

<br />

## データベース設計

7 テーブルで構成されるリレーショナルスキーマです。全テーブルに **Row Level Security (RLS)** を適用し、ユーザーは自分自身のデータのみアクセス可能です。

```
profiles ─────────┬──── mood_logs
(ユーザー情報)     │     (気分・不安度ログ)
                   │
                   ├──── erp_tasks ──── erp_logs
                   │     (ERP課題)       (ERP実施記録)
                   │
                   ├──── thought_records
                   │     (思考記録)
                   │
                   └──── compulsion_types ──── compulsion_logs
                         (強迫行為タイプ)       (強迫行為ログ)
```

| テーブル | 説明 | 主なカラム |
|----------|------|------------|
| `profiles` | ユーザープロフィール | `display_name` |
| `mood_logs` | 気分・不安度の記録 | `anxiety_level (0-10)`, `mood (1-5)`, `note` |
| `erp_tasks` | ERP 曝露課題 | `title`, `description`, `expected_anxiety (0-100)` |
| `erp_logs` | ERP 実施記録 | `task_id`, `actual_anxiety (0-100)`, `note` |
| `thought_records` | CBT 思考記録 | `intrusive_thought`, `emotion`, `cognitive_distortion[]`, `rational_response` |
| `compulsion_types` | 強迫行為カテゴリ | `name` |
| `compulsion_logs` | 強迫行為カウント | `type_id`, `count`, `date` |

<br />

## プロジェクト構成

```
src/
├── app/
│   ├── page.tsx                    # ランディングページ
│   ├── layout.tsx                  # ルートレイアウト（フォント・メタ情報）
│   ├── globals.css                 # グローバルスタイル・アニメーション定義
│   ├── auth/
│   │   ├── login/page.tsx          # ログインページ
│   │   ├── signup/page.tsx         # 新規登録ページ
│   │   └── callback/route.ts      # OAuth コールバック
│   └── dashboard/
│       ├── page.tsx                # ダッシュボード
│       ├── layout.tsx              # サイドバーレイアウト
│       ├── mood/page.tsx           # 気分トラッカー
│       ├── erp/page.tsx            # ERP 課題一覧
│       ├── erp/[id]/page.tsx       # ERP 課題詳細・ログ記録
│       ├── thoughts/page.tsx       # 思考記録
│       ├── compulsions/page.tsx    # 強迫行為ログ
│       └── breathing/page.tsx      # 呼吸エクササイズ
├── components/
│   ├── Providers.tsx               # コンテキストプロバイダー
│   ├── ui/                         # 再利用可能な UI コンポーネント
│   │   ├── ChartTooltip.tsx
│   │   ├── EmptyState.tsx
│   │   ├── FeatureInfo.tsx
│   │   └── Toast.tsx / ToastProvider.tsx
│   └── illustrations/              # SVG イラストコンポーネント
├── hooks/
│   └── useToast.ts                 # トースト通知カスタムフック
├── lib/
│   ├── supabase/
│   │   ├── client.ts               # ブラウザ用 Supabase クライアント
│   │   └── server.ts               # サーバーサイド Supabase クライアント
│   └── types/
│       └── database.ts             # データベース型定義
└── middleware.ts                    # 認証ミドルウェア（ルート保護）
```

<br />

## セットアップ

### 前提条件

- Node.js 18+
- npm / yarn / pnpm
- [Supabase](https://supabase.com/) アカウント

### 1. リポジトリのクローン

```bash
git clone https://github.com/your-username/ocd-support-app.git
cd ocd-support-app
```

### 2. 依存関係のインストール

```bash
npm install
```

### 3. 環境変数の設定

プロジェクトルートに `.env.local` を作成します。

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. データベースのセットアップ

Supabase の SQL Editor で以下のマイグレーションを実行します。

```bash
# supabase/migrations/001_initial.sql の内容を
# Supabase Dashboard > SQL Editor に貼り付けて実行
```

### 5. 開発サーバーの起動

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000) でアプリケーションが起動します。

<br />

## セキュリティ

本アプリケーションでは、メンタルヘルスに関する機密性の高いデータを扱うため、以下のセキュリティ対策を実施しています。

| 対策 | 詳細 |
|------|------|
| **Row Level Security** | 全テーブルに RLS ポリシーを適用。`auth.uid()` による厳密なデータ分離 |
| **認証ミドルウェア** | `/dashboard/*` ルートへの未認証アクセスを自動リダイレクト |
| **サーバーサイドクライアント** | Cookie ベースのセッション管理で安全な認証状態の維持 |
| **入力バリデーション** | データベースレベルの CHECK 制約による値の範囲チェック |

<br />

## UI / UX デザイン

### デザインコンセプト

メンタルヘルスアプリとして、**安心感**と**落ち着き**を与えるデザインを意識しています。

- **カラーパレット** — セージグリーンを基調とした自然を感じる配色
- **Glassmorphism** — `backdrop-blur` を用いた透明感のあるカードデザイン
- **マイクロアニメーション** — `fade-in-up` / `stagger` による段階的な表示
- **レスポンシブ** — モバイルファーストの設計でスマートフォンでも快適に操作可能
- **エンプティステート** — 初回利用時に迷わないよう、イラスト付きの案内を表示

<br />

## 今後の開発予定

- [ ] PWA 対応（オフラインアクセス・プッシュ通知）
- [ ] データエクスポート機能（CSV / PDF）
- [ ] 週次・月次レポートの自動生成
- [ ] ダークモード対応
- [ ] 多言語対応（English）

<br />

## ライセンス

This project is licensed under the [MIT License](LICENSE).
