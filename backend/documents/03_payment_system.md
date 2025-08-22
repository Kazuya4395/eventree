# 決済システム仕様書

## 概要

Eventree アプリケーションの決済システムに関するバックエンド実装仕様

## 機能要件

### 1. プレミアム機能の課金

- **カスタム URL**: ¥100
- **プライベート公開**: ¥100
- **広告非表示**: ¥300

### 2. 決済フロー

1. ユーザーがプレミアム機能を選択
2. 決済内容確認画面で料金計算（消費税 10%含む）
3. Stripe 決済処理
4. 決済完了後、イベント作成・更新

### 3. GraphQL API 設計

#### 3.1 決済意図作成

```graphql
mutation CreatePaymentIntent($data: CreatePaymentIntentInput!) {
  createPaymentIntent(data: $data) {
    clientSecret
    paymentIntentId
    amount
    currency
    breakdown {
      subtotal
      tax
      total
      items {
        name
        price
        description
      }
    }
  }
}
```

**変数例**:

```json
{
  "data": {
    "eventData": {
      "eventName": "サンプルイベント",
      "description": "イベントの説明",
      "venue": "東京都渋谷区",
      "startDate": "2024-12-01T10:00:00Z",
      "endDate": "2024-12-01T18:00:00Z",
      "organizer": "主催者名",
      "category": "conference",
      "isPrivate": true,
      "slug": "sample-event",
      "hideAds": true
    },
    "premiumFeatures": [
      {
        "type": "custom_url",
        "enabled": true
      },
      {
        "type": "private_event",
        "enabled": true
      },
      {
        "type": "hide_ads",
        "enabled": true
      }
    ]
  }
}
```

#### 3.2 決済確認・イベント作成

```graphql
mutation ConfirmPaymentAndCreateEvent(
  $data: ConfirmPaymentAndCreateEventInput!
) {
  confirmPaymentAndCreateEvent(data: $data) {
    id
    uuid
    eventName
    slug
    isPrivate
    hideAds
    status
    createdAt
    user {
      id
      detail {
        name
      }
    }
  }
}
```

#### 3.3 決済履歴取得

```graphql
query MyPayments($first: Int, $after: String) {
  myPayments(first: $first, after: $after) {
    edges {
      node {
        id
        amount
        currency
        status
        event {
          id
          eventName
        }
        premiumFeatures {
          code
          name
          price
        }
        createdAt
      }
      cursor
    }
    pageInfo {
      hasNextPage
      hasPreviousPage
      startCursor
      endCursor
    }
    totalCount
  }
}
```

#### 3.4 プレミアム機能一覧取得

```graphql
query PremiumFeatures {
  premiumFeatures {
    id
    code
    name
    description
    price
    isActive
  }
}
```

#### 3.5 決済詳細取得

```graphql
query Payment($id: ID!) {
  payment(id: $id) {
    id
    amount
    currency
    status
    event {
      id
      eventName
      slug
    }
    premiumFeatures {
      code
      name
      price
      description
    }
    createdAt
    updatedAt
  }
}
```

#### 3.6 REST エンドポイント（Webhook専用）

Stripe Webhookの仕様上、以下のRESTエンドポイントのみ必要：

```
POST /payments/webhook         # Stripe Webhook処理
```

このエンドポイントはStripeからの決済状態変更通知を受信するためのものです。

## データベース設計

### 4. 必要なテーブル

#### 4.1 Payment テーブル

```sql
CREATE TABLE Payment (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId INT NOT NULL,
  eventId INT,
  stripePaymentIntentId VARCHAR(255) UNIQUE NOT NULL,
  amount INT NOT NULL,
  currency VARCHAR(3) DEFAULT 'jpy',
  status ENUM('pending', 'succeeded', 'failed', 'canceled') DEFAULT 'pending',
  metadata JSON,
  createdAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
  updatedAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE,
  FOREIGN KEY (eventId) REFERENCES Event(id) ON DELETE SET NULL,
  INDEX idx_user_id (userId),
  INDEX idx_event_id (eventId),
  INDEX idx_status (status),
  INDEX idx_created_at (createdAt)
);
```

#### 4.2 PremiumFeature テーブル

```sql
CREATE TABLE PremiumFeature (
  id INT PRIMARY KEY AUTO_INCREMENT,
  code VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price INT NOT NULL,
  isActive BOOLEAN DEFAULT TRUE,
  createdAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
  updatedAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)
);
```

#### 4.3 PaymentItem テーブル

```sql
CREATE TABLE PaymentItem (
  id INT PRIMARY KEY AUTO_INCREMENT,
  paymentId INT NOT NULL,
  premiumFeatureId INT NOT NULL,
  price INT NOT NULL,
  createdAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
  FOREIGN KEY (paymentId) REFERENCES Payment(id) ON DELETE CASCADE,
  FOREIGN KEY (premiumFeatureId) REFERENCES PremiumFeature(id),
  INDEX idx_payment_id (paymentId)
);
```

#### 4.4 EventPremiumFeature テーブル

```sql
CREATE TABLE EventPremiumFeature (
  id INT PRIMARY KEY AUTO_INCREMENT,
  eventId INT NOT NULL,
  premiumFeatureId INT NOT NULL,
  paymentId INT,
  isActive BOOLEAN DEFAULT TRUE,
  expiresAt DATETIME(6),
  createdAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
  updatedAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  FOREIGN KEY (eventId) REFERENCES Event(id) ON DELETE CASCADE,
  FOREIGN KEY (premiumFeatureId) REFERENCES PremiumFeature(id),
  FOREIGN KEY (paymentId) REFERENCES Payment(id) ON DELETE SET NULL,
  UNIQUE KEY unique_event_feature (eventId, premiumFeatureId),
  INDEX idx_event_id (eventId),
  INDEX idx_expires_at (expiresAt)
);
```

## GraphQL スキーマ

### 5. 型定義

```graphql
type Payment {
  id: ID!
  amount: Int!
  currency: String!
  status: PaymentStatus!
  event: Event
  premiumFeatures: [PremiumFeature!]!
  createdAt: DateTime!
  updatedAt: DateTime!
}

type PremiumFeature {
  id: ID!
  code: String!
  name: String!
  description: String
  price: Int!
  isActive: Boolean!
}

type PaymentIntent {
  clientSecret: String!
  paymentIntentId: String!
  amount: Int!
  currency: String!
  breakdown: PaymentBreakdown!
}

type PaymentBreakdown {
  subtotal: Int!
  tax: Int!
  total: Int!
  items: [PaymentItem!]!
}

type PaymentItem {
  name: String!
  price: Int!
  description: String!
}

enum PaymentStatus {
  PENDING
  SUCCEEDED
  FAILED
  CANCELED
}

input PremiumFeatureInput {
  type: String!
  enabled: Boolean!
}

input CreatePaymentIntentInput {
  eventData: EventCreateInput!
  premiumFeatures: [PremiumFeatureInput!]!
}

input ConfirmPaymentAndCreateEventInput {
  paymentIntentId: String!
  eventData: EventCreateInput!
}

type PaymentConnection {
  edges: [PaymentEdge!]!
  pageInfo: PageInfo!
  totalCount: Int!
}

type PaymentEdge {
  node: Payment!
  cursor: String!
}

type Query {
  premiumFeatures: [PremiumFeature!]!

  myPayments(first: Int, after: String): PaymentConnection!

  payment(id: ID!): Payment
}

type Mutation {
  createPaymentIntent(data: CreatePaymentIntentInput!): PaymentIntent!

  confirmPaymentAndCreateEvent(data: ConfirmPaymentAndCreateEventInput!): Event!
}
```

## ビジネスロジック

### 6. 料金計算

#### 6.1 プレミアム機能料金

```typescript
const PREMIUM_FEATURES = {
  CUSTOM_URL: {
    code: "custom_url",
    name: "カスタムURL",
    price: 100,
    description: "独自のURLでイベントページを公開",
  },
  PRIVATE_EVENT: {
    code: "private_event",
    name: "プライベート公開",
    price: 100,
    description: "招待された人のみがアクセス可能",
  },
  HIDE_ADS: {
    code: "hide_ads",
    name: "広告非表示",
    price: 300,
    description: "イベントページから広告を非表示",
  },
};
```

#### 6.2 税金計算

```typescript
const TAX_RATE = 0.1; // 消費税10%

function calculateTotal(subtotal: number): {
  subtotal: number;
  tax: number;
  total: number;
} {
  const tax = Math.floor(subtotal * TAX_RATE);
  const total = subtotal + tax;

  return { subtotal, tax, total };
}
```

### 7. 決済処理フロー

#### 7.1 決済意図作成

1. プレミアム機能の選択状態を確認
2. 料金を計算（小計・税金・合計）
3. Stripe PaymentIntent を作成
4. データベースに Payment レコードを作成（status: pending）
5. クライアントに clientSecret を返却

#### 7.2 決済確認・イベント作成

1. PaymentIntent の状態を Stripe API で確認
2. 決済が成功している場合：
   - Event レコードを作成
   - EventPremiumFeature レコードを作成
   - Payment レコードの status を succeeded に更新
3. 決済が失敗している場合：
   - Payment レコードの status を failed に更新
   - エラーレスポンスを返却

### 8. Webhook 処理

#### 8.1 対応イベント

- `payment_intent.succeeded`: 決済成功
- `payment_intent.payment_failed`: 決済失敗
- `payment_intent.canceled`: 決済キャンセル

#### 8.2 処理内容

1. Webhook 署名を検証
2. イベントタイプに応じて Payment レコードの status を更新
3. 必要に応じて関連するイベントやプレミアム機能の状態を更新

## セキュリティ要件

### 9. Stripe 設定

#### 9.1 環境変数

```
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

#### 9.2 セキュリティ対策

- Webhook エンドポイントの署名検証
- 決済金額の改ざん防止（サーバーサイドで再計算）
- 重複決済の防止（idempotency key 使用）
- PCI DSS 準拠（Stripe Elements 使用）

### 10. エラーハンドリング

#### 10.1 決済エラー

- カード情報不正
- 残高不足
- 決済処理タイムアウト
- ネットワークエラー

#### 10.2 システムエラー

- データベース接続エラー
- Stripe API エラー
- 内部サーバーエラー

## 監視・ログ

### 11. ログ出力

- 決済処理の開始・完了
- エラー発生時の詳細情報
- Webhook 受信ログ
- 不正アクセス試行

### 12. アラート設定

- 決済失敗率の異常値
- Webhook 処理失敗
- API レスポンス時間の異常値

## テスト要件

### 13. 単体テスト

- 料金計算ロジック
- バリデーション処理
- エラーハンドリング

### 14. 結合テスト

- Stripe API との連携
- Webhook 処理
- データベース操作

### 15. E2E テスト

- 決済フロー全体
- エラーケースの処理
- 異常系のテスト

## 実装ガイド

Stripe APIとNestJSを組み合わせて決済システムを実装します。GraphQLでの決済フローとWebhookによる非同期処理を適切に設計し、セキュアな決済システムを構築します。
