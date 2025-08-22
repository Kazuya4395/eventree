# Eventree バックエンド実装仕様書 - 総合概要

## プロジェクト概要

### アプリケーション名

Eventree - イベント管理プラットフォーム

### 目的

ユーザーが簡単にイベントを作成・管理・公開できるプラットフォームを提供する

### 主要機能

1. **認証機能**: Instagram OAuth による認証
2. **イベント管理**: イベントの作成・編集・削除・公開
3. **決済システム**: プレミアム機能の課金処理
4. **ファイルアップロード**: 画像ファイルのアップロード・最適化
5. **AI 画像解析**: 画像からイベント情報の自動抽出

## 技術スタック

### バックエンド

- **ランタイム**: Node.js 22.11.0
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

### インフラ

- **コンテナ**: Docker
- **オーケストレーション**: Docker Compose
- **クラウド**: Google Cloud Platform
- **CI/CD**: Cloud Build
- **監視**: Cloud Logging, Cloud Monitoring

## アーキテクチャ設計

### ディレクトリ構造

```
backend/
├── src/
│   ├── main.ts                 # アプリケーションエントリーポイント
│   ├── schema.graphql          # GraphQL スキーマ定義
│   ├── modules/                # 機能別モジュール
│   │   ├── app.module.ts
│   │   ├── auth.module.ts
│   │   ├── event.module.ts
│   │   ├── payment.module.ts
│   │   ├── upload.module.ts
│   │   └── ai.module.ts
│   ├── resolvers/              # GraphQL リゾルバー
│   │   ├── auth.resolver.ts
│   │   ├── event.resolver.ts
│   │   ├── payment.resolver.ts
│   │   ├── upload.resolver.ts
│   │   └── ai.resolver.ts
│   ├── services/               # ビジネスロジック
│   │   ├── auth.service.ts
│   │   ├── event.service.ts
│   │   ├── payment.service.ts
│   │   ├── upload.service.ts
│   │   └── ai.service.ts
│   ├── controllers/            # 特定用途コントローラー（ファイルアップロード・Webhook）
│   │   ├── upload.controller.ts
│   │   └── webhook.controller.ts
│   ├── lib/                    # 共通ライブラリ
│   │   ├── prisma/
│   │   ├── auth/
│   │   ├── storage/
│   │   └── ai/
│   └── @generated/             # Prisma 生成ファイル
├── prisma/
│   ├── schema.prisma           # データベーススキーマ
│   ├── migrations/             # マイグレーションファイル
│   └── seeds/                  # シードデータ
├── docker/
│   ├── Dockerfile
│   └── docker-compose.yml
├── documents/                  # 仕様書（本ドキュメント群）
└── scripts/                   # デプロイ・運用スクリプト
```

### レイヤー構成

```
┌─────────────────────────────────────┐
│           Frontend (Next.js)        │
└─────────────────────────────────────┘
                    │ HTTP/GraphQL
┌─────────────────────────────────────┐
│         API Gateway Layer           │
│  - GraphQL Endpoint (Primary API)   │
│  - REST Endpoints (Upload/Webhook)  │
└─────────────────────────────────────┘
                    │
┌─────────────────────────────────────┐
│        Business Logic Layer        │
│  - Resolvers                       │
│  - Services                        │
│  - Validation                      │
└─────────────────────────────────────┘
                    │
┌─────────────────────────────────────┐
│         Data Access Layer          │
│  - Prisma ORM                      │
│  - Database Queries                │
└─────────────────────────────────────┘
                    │
┌─────────────────────────────────────┐
│        External Services           │
│  - MySQL Database                  │
│  - Redis Cache/Queue               │
│  - Google Cloud Storage            │
│  - Stripe API                      │
│  - Instagram API                   │
│  - Google Vision API               │
│  - Google Gemini API               │
└─────────────────────────────────────┘
```

## データベース設計概要

### 主要テーブル

1. **User**: ユーザー情報
2. **UserDetail**: ユーザー詳細情報
3. **UserAuth**: 認証情報
4. **Event**: イベント情報
5. **EventCategory**: イベントカテゴリー
6. **Payment**: 決済情報
7. **PremiumFeature**: プレミアム機能定義
8. **UploadedFile**: アップロードファイル情報
9. **ImageAnalysis**: AI 画像解析結果

### ER 図概要

```
User ──┐
       ├── UserDetail
       ├── UserAuth
       ├── Event ──┐
       │           ├── EventView
       │           └── EventPremiumFeature
       ├── Payment ──── PaymentItem
       ├── UploadedFile
       └── ImageAnalysis

PremiumFeature ──── EventPremiumFeature
EventCategory
AIServiceUsage
```

## API 設計

### 主要API: GraphQL

EventreeのメインAPIはGraphQLを採用しています。すべてのデータ操作（認証、イベント管理、決済など）はGraphQLを通じて行われます。

```
POST /graphql                   # GraphQL エンドポイント（メインAPI）
GET /graphql                    # GraphQL Playground（開発環境）
```

### 補助的なREST エンドポイント

以下の特定用途でのみRESTエンドポイントを使用します：

```
POST /upload/image              # ファイルアップロード（マルチパート対応）
POST /payments/webhook          # Stripe Webhook（外部サービス連携）
POST /auth/instagram/callback   # Instagram OAuth コールバック
```

### 主要な GraphQL 操作

#### Query

- `me`: 現在のユーザー情報取得
- `events`: イベント一覧取得
- `event`: イベント詳細取得
- `myEvents`: 自分のイベント一覧取得
- `myPayments`: 決済履歴取得
- `imageAnalysis`: AI 解析結果取得

#### Mutation

- `instagramLogin`: Instagram ログイン
- `createEvent`: イベント作成
- `updateEvent`: イベント更新
- `deleteEvent`: イベント削除
- `createPaymentIntent`: 決済意図作成
- `confirmPaymentAndCreateEvent`: 決済確認・イベント作成
- `uploadFile`: ファイルアップロード
- `analyzeImage`: AI 画像解析実行

## セキュリティ設計

### 認証・認可

- JWT トークンベース認証
- リフレッシュトークンによる自動更新
- Instagram OAuth 2.0 連携
- ロールベースアクセス制御

### データ保護

- 入力値検証・サニタイズ
- SQL インジェクション対策
- XSS 対策
- CSRF 対策
- レート制限

### API セキュリティ

- HTTPS 通信の強制
- CORS 設定
- Webhook 署名検証
- API キーの安全な管理

## パフォーマンス設計

### キャッシュ戦略

- Redis による API レスポンスキャッシュ
- GraphQL クエリ結果キャッシュ
- 画像ファイル CDN 配信

### データベース最適化

- 適切なインデックス設計
- N+1 問題の回避（DataLoader 使用）
- ページネーション実装
- クエリ最適化

### 非同期処理

- BullMQ による背景ジョブ処理
- AI 画像解析の非同期実行
- メール送信の非同期処理

## 監視・ログ設計

### ログ出力

- 構造化ログ（JSON 形式）
- ログレベル別出力
- エラー詳細情報
- パフォーマンスメトリクス

### 監視項目

- API レスポンス時間
- エラー発生率
- データベース接続状況
- 外部 API 呼び出し状況
- リソース使用量

### アラート設定

- エラー率閾値超過
- レスポンス時間異常
- データベース接続エラー
- 外部サービス障害

## デプロイ・運用

### 環境構成

- **開発環境**: ローカル Docker 環境
- **ステージング環境**: Google Cloud Run
- **本番環境**: Google Cloud Run + Cloud SQL

### CI/CD パイプライン

1. コードプッシュ
2. 自動テスト実行
3. Docker イメージビルド
4. Container Registry へプッシュ
5. Cloud Run へデプロイ

### バックアップ戦略

- データベース自動バックアップ（日次）
- ファイルストレージバックアップ
- 設定ファイルバックアップ

## 開発ガイドライン

### コーディング規約

- TypeScript Strict モード使用
- ESLint + Prettier による自動フォーマット
- 命名規則の統一
- コメント記述ルール

### テスト戦略

- 単体テスト（Jest）
- 統合テスト（Supertest）
- E2E テスト（Playwright）
- テストカバレッジ 80% 以上

### Git ワークフロー

- Git Flow ベース
- プルリクエストレビュー必須
- 自動テスト通過必須
- コミットメッセージ規約

## 各機能の詳細仕様

詳細な実装仕様については、以下の個別ドキュメントを参照してください：

1. [認証機能仕様書](./01_authentication.md)
2. [イベント管理機能仕様書](./02_event_management.md)
3. [決済システム仕様書](./03_payment_system.md)
4. [ファイルアップロード機能仕様書](./04_file_upload.md)
5. [AI 画像解析機能仕様書](./05_ai_image_analysis.md)

## 開発ガイド

### 開発開始時の推奨手順

1. 本仕様書の各機能ドキュメントを確認
2. データベーススキーマの設計・実装
3. 認証機能から順次実装
4. 各機能の単体テスト作成
5. 統合テスト・E2E テスト作成
6. デプロイ・運用環境構築

### 実装の特徴

- Instagram OAuth 認証システム
- GraphQL API による統一されたデータアクセス
- Stripe 決済システムの統合
- Google Cloud サービスとの連携
- AI 画像解析機能
- プレミアム機能の課金システム

## 今後の拡張予定

### Phase 2 機能

- イベント参加者管理
- チケット販売機能
- イベント評価・レビュー機能
- プッシュ通知機能

### Phase 3 機能

- イベント推薦システム
- ソーシャル機能（フォロー・シェア）
- 多言語対応
- モバイルアプリ対応

この総合仕様書により、Eventree バックエンドシステムの全体像と各機能の関係性を理解し、効率的な開発を進めることができます。
