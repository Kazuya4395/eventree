# Eventree Backend

Eventree バックエンド API - イベント管理プラットフォーム

## 概要

NestJS + Prisma + GraphQL + MySQL を使用したイベント管理プラットフォームのバックエンド API です。

## 主要機能

- **認証機能**: Instagram OAuth による認証
- **イベント管理**: イベントの作成・編集・削除・公開
- **決済システム**: Stripe を使用したプレミアム機能の課金処理
- **ファイルアップロード**: 画像ファイルのアップロード・最適化
- **AI 画像解析**: Google Cloud Vision API を使用した画像からのイベント情報自動抽出

## 技術スタック

- **フレームワーク**: NestJS
- **言語**: TypeScript
- **データベース**: MySQL 8.0
- **ORM**: Prisma
- **API**: GraphQL (Apollo Server)
- **認証**: JWT + Instagram OAuth
- **決済**: Stripe
- **ファイルストレージ**: Google Cloud Storage
- **AI サービス**: Google Cloud Vision API, Google Gemini
- **キャッシュ**: Redis

## セットアップ

### 前提条件

- Node.js 22+
- Docker & Docker Compose
- MySQL 8.0
- Redis

### インストール

1. 依存関係のインストール

```bash
npm install
```

2. 環境変数の設定

```bash
cp .env.example .env
# .env ファイルを編集して必要な環境変数を設定
```

3. データベースの起動

```bash
docker-compose up -d mysql redis
```

4. Prisma の設定

```bash
npm run prisma:generate
npm run prisma:push
```

5. アプリケーションの起動

```bash
npm run dev
```

## 開発

### 利用可能なスクリプト

- `npm run dev` - 開発サーバーの起動
- `npm run build` - プロダクションビルド
- `npm run start` - プロダクションサーバーの起動
- `npm run prisma:generate` - Prisma クライアントの生成
- `npm run prisma:push` - データベーススキーマの同期
- `npm run prisma:studio` - Prisma Studio の起動
- `npm run lint` - ESLint の実行
- `npm run lint:fix` - ESLint の自動修正

### Docker での開発

```bash
# 全サービスの起動
docker-compose up

# 特定のサービスのみ起動
docker-compose up mysql redis

# バックグラウンドで起動
docker-compose up -d
```

## API エンドポイント

### GraphQL（メインAPI）

EventreeのメインAPIはGraphQLを採用しています。すべてのデータ操作（認証、イベント管理、決済など）はGraphQLを通じて行われます。

- **エンドポイント**: `http://localhost:3000/graphql`
- **Playground**: 開発環境で利用可能
- **主要な操作**:
  - 認証: `instagramLogin`, `logout`, `me`
  - イベント管理: `createEvent`, `updateEvent`, `deleteEvent`, `events`
  - 決済: `createPaymentIntent`, `confirmPaymentAndCreateEvent`
  - ファイルアップロード: `uploadFile`, `deleteFile`
  - AI画像解析: `analyzeImage`, `imageAnalysis`

### REST API（補助的用途）

以下の特定用途でのみRESTエンドポイントを使用します：

- **ファイルアップロード**: `POST /upload/image` (multipart/form-data対応)
- **Stripe Webhook**: `POST /payments/webhook` (外部サービス連携)
- **Instagram OAuth**: `POST /auth/instagram/callback` (OAuth仕様準拠)

### API ドキュメント

- **GraphQL Playground**: `http://localhost:3000/graphql` (開発環境)
- **Swagger**: `http://localhost:3000/swagger` (RESTエンドポイント用)

## データベース

### マイグレーション

```bash
# マイグレーションファイルの作成
npm run prisma:migrate

# マイグレーションの適用
npm run prisma:deploy

# データベースのリセット
npm run prisma:reset
```

### シードデータ

```bash
npm run prisma:seed
```

## 環境変数

主要な環境変数については `.env.example` を参照してください。

### 必須の環境変数

- `DATABASE_URL` - MySQL 接続文字列
- `JWT_SECRET` - JWT 署名用秘密鍵
- `INSTAGRAM_CLIENT_ID` - Instagram OAuth クライアント ID
- `INSTAGRAM_CLIENT_SECRET` - Instagram OAuth クライアントシークレット
- `STRIPE_SECRET_KEY` - Stripe 秘密鍵
- `GCS_PROJECT_ID` - Google Cloud Storage プロジェクト ID
- `GOOGLE_GEMINI_API_KEY` - Google Gemini API キー

## デプロイ

### Google Cloud Run

```bash
# Docker イメージのビルド
docker build -t eventree-backend .

# Google Cloud Run へのデプロイ
gcloud run deploy eventree-backend --image eventree-backend --platform managed
```

## 監視・ログ

- **ログレベル**: `LOG_LEVEL` 環境変数で設定
- **構造化ログ**: JSON 形式で出力
- **ヘルスチェック**: `/health` エンドポイント

## セキュリティ

- HTTPS 通信の強制
- CORS 設定
- レート制限
- 入力値検証・サニタイズ
- JWT トークンベース認証

## ライセンス

UNLICENSED

## 開発者

Kazuya4395

## 参考資料

- [NestJS Documentation](https://docs.nestjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [GraphQL Documentation](https://graphql.org/learn/)
- [Stripe API Documentation](https://stripe.com/docs/api)
- [Instagram Basic Display API](https://developers.facebook.com/docs/instagram-basic-display-api)
