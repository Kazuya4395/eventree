# イベント管理機能仕様書

## 概要

Eventree アプリケーションのイベント管理機能に関するバックエンド実装仕様

## 機能要件

### 1. イベント作成・編集・削除

- **目的**: ユーザーがイベントを作成、編集、削除できる機能を提供
- **対象**: 認証済みユーザー

### 2. イベント公開・非公開設定

- **パブリックイベント**: 誰でも閲覧可能、検索エンジンにインデックス
- **プライベートイベント**: 誰でも閲覧可能だが、noindexで検索エンジンにインデックスされない（プレミアム機能）

### 3. GraphQL API 設計

#### 3.1 イベント作成

```graphql
mutation CreateEvent($data: EventCreateInput!) {
  createEvent(data: $data) {
    id
    uuid
    eventName
    description
    venue
    startDate
    endDate
    organizer
    category
    thumbnail
    participantCount
    participationFee
    hasParking
    rainOrShine
    isPrivate
    slug
    hideAds
    status
    createdAt
    updatedAt
    user {
      id
      detail {
        name
      }
    }
  }
}
```

#### 3.2 イベント更新

```graphql
mutation UpdateEvent($id: ID!, $data: EventUpdateInput!) {
  updateEvent(id: $id, data: $data) {
    id
    uuid
    eventName
    description
    venue
    startDate
    endDate
    organizer
    category
    thumbnail
    participantCount
    participationFee
    hasParking
    rainOrShine
    isPrivate
    slug
    hideAds
    status
    createdAt
    updatedAt
  }
}
```

#### 3.3 イベント削除

```graphql
mutation DeleteEvent($id: ID!) {
  deleteEvent(id: $id)
}
```

#### 3.4 イベント一覧取得（パブリック）

```graphql
query Events(
  $first: Int
  $after: String
  $where: EventWhereInput
  $orderBy: EventOrderByInput
) {
  events(first: $first, after: $after, where: $where, orderBy: $orderBy) {
    edges {
      node {
        id
        uuid
        eventName
        description
        venue
        startDate
        endDate
        organizer
        category
        thumbnail
        participantCount
        participationFee
        hasParking
        rainOrShine
        slug
        createdAt
        user {
          id
          detail {
            name
          }
        }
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

#### 3.5 イベント詳細取得

```graphql
query Event($id: ID, $slug: String) {
  event(id: $id, slug: $slug) {
    id
    uuid
    eventName
    description
    venue
    startDate
    endDate
    organizer
    category
    thumbnail
    participantCount
    participationFee
    hasParking
    rainOrShine
    isPrivate
    slug
    hideAds
    status
    createdAt
    updatedAt
    viewCount
    user {
      id
      detail {
        name
      }
    }
  }
}
```

#### 3.6 ユーザーのイベント一覧取得

```graphql
query MyEvents(
  $first: Int
  $after: String
  $where: EventWhereInput
  $orderBy: EventOrderByInput
) {
  myEvents(first: $first, after: $after, where: $where, orderBy: $orderBy) {
    edges {
      node {
        id
        uuid
        eventName
        description
        venue
        startDate
        endDate
        organizer
        category
        thumbnail
        participantCount
        participationFee
        hasParking
        rainOrShine
        isPrivate
        slug
        hideAds
        status
        createdAt
        updatedAt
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

#### 3.7 イベントカテゴリー一覧取得

```graphql
query EventCategories {
  eventCategories {
    id
    value
    label
  }
}
```

## データベース設計

### 4. 必要なテーブル

#### 4.1 Event テーブル

```sql
CREATE TABLE Event (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId INT NOT NULL,
  uuid VARCHAR(255) UNIQUE DEFAULT (UUID()),
  eventName VARCHAR(255) NOT NULL,
  description LONGTEXT,
  venue VARCHAR(255) NOT NULL,
  startDate DATETIME(6) NOT NULL,
  endDate DATETIME(6) NOT NULL,
  organizer VARCHAR(255) NOT NULL,
  category VARCHAR(100),
  thumbnail VARCHAR(255),
  participantCount INT,
  participationFee INT DEFAULT 0,
  hasParking BOOLEAN DEFAULT FALSE,
  rainOrShine BOOLEAN DEFAULT FALSE,
  isPrivate BOOLEAN DEFAULT FALSE,
  slug VARCHAR(255) UNIQUE,
  hideAds BOOLEAN DEFAULT FALSE,
  status ENUM('publish', 'pending', 'private', 'future') DEFAULT 'publish',
  createdAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
  updatedAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE,
  INDEX idx_user_id (userId),
  INDEX idx_category (category),
  INDEX idx_start_date (startDate),
  INDEX idx_status (status),
  INDEX idx_slug (slug)
);
```

#### 4.2 EventCategory テーブル

```sql
CREATE TABLE EventCategory (
  id INT PRIMARY KEY AUTO_INCREMENT,
  value VARCHAR(100) UNIQUE NOT NULL,
  label VARCHAR(255) NOT NULL,
  createdAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
  updatedAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)
);
```

#### 4.3 EventView テーブル（閲覧ログ）

```sql
CREATE TABLE EventView (
  id INT PRIMARY KEY AUTO_INCREMENT,
  eventId INT NOT NULL,
  ipAddress VARCHAR(45),
  userAgent TEXT,
  sessionId VARCHAR(255),
  createdAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
  FOREIGN KEY (eventId) REFERENCES Event(id) ON DELETE CASCADE,
  INDEX idx_event_id (eventId),
  INDEX idx_created_at (createdAt)
);
```

## GraphQL スキーマ

### 5. 型定義

```graphql
type Event {
  id: ID!
  uuid: String!
  eventName: String!
  description: String
  venue: String!
  startDate: DateTime!
  endDate: DateTime!
  organizer: String!
  category: String
  thumbnail: String
  participantCount: Int
  participationFee: Int
  hasParking: Boolean
  rainOrShine: Boolean
  isPrivate: Boolean
  slug: String
  hideAds: Boolean
  status: Status!
  createdAt: DateTime!
  updatedAt: DateTime!
  user: User!
  viewCount: Int
}

type EventCategory {
  id: ID!
  value: String!
  label: String!
}

input EventCreateInput {
  eventName: String!
  description: String
  venue: String!
  startDate: DateTime!
  endDate: DateTime!
  organizer: String!
  category: String
  thumbnail: String
  participantCount: Int
  participationFee: Int
  hasParking: Boolean
  rainOrShine: Boolean
  isPrivate: Boolean
  slug: String
  hideAds: Boolean
}

input EventUpdateInput {
  eventName: String
  description: String
  venue: String
  startDate: DateTime
  endDate: DateTime
  organizer: String
  category: String
  thumbnail: String
  participantCount: Int
  participationFee: Int
  hasParking: Boolean
  rainOrShine: Boolean
  isPrivate: Boolean
  slug: String
  hideAds: Boolean
  status: Status
}

input EventWhereInput {
  category: String
  search: String
  userId: Int
  status: Status
  isPrivate: Boolean
}

input EventOrderByInput {
  startDate: SortOrder
  createdAt: SortOrder
  viewCount: SortOrder
}

type EventConnection {
  edges: [EventEdge!]!
  pageInfo: PageInfo!
  totalCount: Int!
}

type EventEdge {
  node: Event!
  cursor: String!
}

type Query {
  events(
    first: Int
    after: String
    where: EventWhereInput
    orderBy: EventOrderByInput
  ): EventConnection!

  event(id: ID, slug: String): Event

  myEvents(
    first: Int
    after: String
    where: EventWhereInput
    orderBy: EventOrderByInput
  ): EventConnection!

  eventCategories: [EventCategory!]!
}

type Mutation {
  createEvent(data: EventCreateInput!): Event!
  updateEvent(id: ID!, data: EventUpdateInput!): Event!
  deleteEvent(id: ID!): Boolean!
}
```

## ビジネスロジック

### 6. バリデーション

#### 6.1 必須項目チェック

- eventName: 1 文字以上 255 文字以下
- venue: 1 文字以上 255 文字以下
- startDate: 現在時刻以降
- endDate: startDate 以降
- organizer: 1 文字以上 255 文字以下

#### 6.2 プレミアム機能チェック

- slug: カスタム URL は課金対象
- isPrivate: プライベート公開は課金対象
- hideAds: 広告非表示は課金対象

#### 6.3 重複チェック

- slug: 既存の slug と重複しないこと

### 7. 権限管理

#### 7.1 作成権限

- 認証済みユーザーのみ

#### 7.2 編集・削除権限

- イベント作成者のみ
- 管理者権限を持つユーザー

#### 7.3 閲覧権限

- パブリックイベント: 全ユーザー、検索エンジンインデックス対象
- プライベートイベント: 全ユーザー、検索エンジンインデックス対象外（noindex）

### 8. 検索・フィルタリング

#### 8.1 全文検索

- イベント名
- 説明文
- 開催地
- 主催者名

#### 8.2 フィルタリング

- カテゴリー別
- 開催日期間
- 参加費用範囲
- 駐車場有無
- 雨天決行

#### 8.3 ソート

- 開催日順（昇順・降順）
- 作成日順（昇順・降順）
- 閲覧数順（降順）

## セキュリティ要件

### 9. 入力値検証

- XSS 対策（HTML エスケープ）
- SQL インジェクション対策（パラメータ化クエリ）
- ファイルアップロード制限（画像ファイルのみ）

### 10. レート制限

- イベント作成: 1 ユーザーあたり 1 日 10 件まで
- API 呼び出し: 1IP あたり 1 分間 100 リクエストまで

## パフォーマンス要件

### 11. キャッシュ戦略

- イベント一覧: Redis で 5 分間キャッシュ
- イベント詳細: Redis で 10 分間キャッシュ
- カテゴリー一覧: Redis で 1 時間キャッシュ

### 12. データベース最適化

- 適切なインデックス設定
- N+1 問題の回避（GraphQL DataLoader 使用）
- ページネーション実装

## 実装ガイド

NestJSとPrismaを使用してイベント管理機能を実装します。GraphQLリゾルバーとサービス層を分離し、適切なバリデーションとエラーハンドリングを行います。
