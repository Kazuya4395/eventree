# Eventree Frontend

イベント管理プラットフォーム「Eventree」のフロントエンドアプリケーション

## 概要

Eventreeは、イベントの作成・管理・公開を行うWebアプリケーションです。ユーザーはイベントを作成し、公開して参加者を募ることができます。また、AI画像解析機能を使用してイベント画像から情報を自動抽出する機能も提供しています。

## 技術スタック

### フレームワーク・ライブラリ

- **Next.js 15.5.0** - React フレームワーク（App Router使用）
- **React 19.1.1** - UIライブラリ
- **TypeScript 5.9.2** - 型安全な開発

### スタイリング

- **SCSS/Sass** - CSSプリプロセッサ
- **CSS Modules** - スコープ化されたCSS
- **Normalize.css** - ブラウザ間の差異を正規化

### 状態管理・データフェッチング

- **Jotai** - 軽量な状態管理ライブラリ
- **TanStack Query (React Query)** - サーバー状態管理
- **GraphQL Request** - GraphQL クライアント

### フォーム・バリデーション

- **React Hook Form** - フォーム管理
- **Zod** - スキーマバリデーション
- **@hookform/resolvers** - React Hook FormとZodの統合

### ユーティリティ

- **Day.js** - 日付操作ライブラリ
- **React Icons** - アイコンライブラリ
- **React Toastify** - 通知システム
- **Sanitize HTML** - HTMLサニタイゼーション
- **Sharp** - 画像最適化

### 開発・ビルドツール

- **ESLint** - コード品質チェック
- **Prettier** - コードフォーマッター
- **Stylelint** - CSSリンター
- **Bundle Analyzer** - バンドルサイズ分析

### 監視・分析

- **Sentry** - エラー監視
- **Google Tag Manager** - アナリティクス
- **Google AdSense** - 広告配信

## プロジェクト構造

```
src/
├── app/                    # Next.js App Router
│   ├── auth/              # 認証関連ページ
│   ├── dashboard/         # ダッシュボードページ
│   ├── events/            # イベント関連ページ
│   ├── privacy/           # プライバシーポリシー
│   └── terms/             # 利用規約
├── components/            # 共通UIコンポーネント
│   ├── Button/
│   ├── Input/
│   ├── Select/
│   ├── CheckBox/
│   ├── Toggle/
│   ├── Typography/
│   └── GoogleAdSense/
├── feature/               # 機能別コンポーネント
│   ├── auth/              # 認証機能
│   ├── dashboard/         # ダッシュボード機能
│   ├── event/             # イベント管理機能
│   ├── landing/           # ランディングページ
│   ├── legal/             # 法的ページ
│   └── shared/            # 共有コンポーネント
├── providers/             # Context Providers
├── atoms/                 # Jotai atoms
├── libs/                  # ユーティリティ関数
├── hooks/                 # カスタムフック
├── types/                 # TypeScript型定義
├── styles/                # グローバルスタイル
└── fonts/                 # フォントファイル
```

## 主要機能

### 認証機能

- ユーザー登録・ログイン
- 認証コールバック処理

### イベント管理機能

- イベント作成・編集・削除
- イベント一覧表示（公開・ダッシュボード）
- イベント詳細表示
- AI画像解析による情報自動抽出
- カテゴリ別分類
- 参加費・参加人数管理

### ダッシュボード機能

- ユーザー専用管理画面
- 作成したイベントの管理

### UI/UXコンポーネント

- レスポンシブデザイン
- アクセシビリティ対応
- 統一されたデザインシステム

## 開発環境セットアップ

### 必要な環境

- Node.js (バージョンは`.node-version`を参照)
- pnpm

### インストール

```bash
# 依存関係のインストール
pnpm install
```

### 開発サーバー起動

```bash
# 開発サーバー起動（Next.js + SCSS監視）
pnpm dev

# Next.jsのみ起動
pnpm dev:next

# React Scanを使用したパフォーマンス分析
pnpm scan
```

### ビルド

```bash
# プロダクションビルド
pnpm build

# バンドル分析付きビルド
pnpm analyze
```

### リンティング

```bash
# ESLint実行
pnpm lint

# Stylelint実行
pnpm stylelint
```

## 設定ファイル

### TypeScript設定 (`tsconfig.json`)

- パスエイリアス設定（`@/*` → `src/*`）
- Next.js最適化設定
- 厳密な型チェック

### Next.js設定 (`next.config.ts`)

- SCSS設定とグローバル変数の自動インポート
- スタンドアロン出力設定
- バンドル分析機能

### スタイル設定

- SCSS変数の自動インポート
- CSS Modulesによるスコープ化
- レスポンシブデザイン対応

## コーディング規約

### TypeScript

- インターフェースを型よりも優先
- 関数型コンポーネントの使用
- 厳密な型定義

### ファイル命名規則

- コンポーネント: PascalCase (`EventCreateForm.tsx`)
- ユーティリティ: camelCase (`formatPrice.ts`)
- スタイル: `style.module.scss`

### コンポーネント構造

- 各コンポーネントディレクトリに以下を配置:
  - `ComponentName.tsx` - メインコンポーネント
  - `style.module.scss` - スタイル
  - `index.ts` - エクスポート

## パフォーマンス最適化

- React Server Components (RSC) の活用
- 動的インポートによる遅延読み込み
- 画像最適化 (Sharp)
- バンドルサイズ最適化
- Web Vitals対応

## 環境変数

以下の環境変数が必要です：

```bash
NEXT_PUBLIC_GTM_CONTAINER_ID=    # Google Tag Manager ID
# その他の環境変数は実装に応じて追加
```

## ライセンス

ISC License

## 開発者向け情報

### 新機能追加時の注意点

1. Feature-based architectureに従ってファイルを配置
2. TypeScriptの型定義を適切に行う
3. CSS Modulesを使用してスタイルをスコープ化
4. React Server Componentsを優先的に使用
5. パフォーマンスを考慮した実装

### デバッグ・監視

- Sentry によるエラー監視
- React Query Devtools による状態確認
- Jotai Devtools による状態管理デバッグ
- React Scan によるパフォーマンス分析
