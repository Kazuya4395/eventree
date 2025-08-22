# 認証機能仕様書

## 概要

Eventree アプリケーションの認証機能に関するバックエンド実装仕様

## 機能要件

### 1. Instagram OAuth 認証

- **目的**: ユーザーが Instagram アカウントでログイン可能にする
- **フロー**:
  1. フロントエンドから Instagram OAuth URL にリダイレクト
  2. Instagram 認証後、コールバック URL で認証コードを受信
  3. 認証コードをアクセストークンに交換
  4. ユーザー情報を取得してアカウント作成/ログイン処理

### 2. GraphQL API 設計

#### 2.1 認証関連のMutation

**Instagram ログイン**:

```graphql
mutation InstagramLogin($code: String!, $state: String) {
  instagramLogin(code: $code, state: $state) {
    accessToken
    refreshToken
    user {
      id
      uuid
      detail {
        name
        email
        image
      }
    }
  }
}
```

**ログアウト**:

```graphql
mutation Logout {
  logout
}
```

**トークンリフレッシュ**:

```graphql
mutation RefreshToken {
  refreshToken {
    accessToken
    refreshToken
    user {
      id
      uuid
      detail {
        name
        email
        image
      }
    }
  }
}
```

#### 2.2 認証関連のQuery

**現在のユーザー情報取得**:

```graphql
query Me {
  me {
    id
    uuid
    detail {
      name
      email
      image
    }
    role {
      name
    }
    status
    createdAt
    updatedAt
  }
}
```

#### 2.3 REST エンドポイント（OAuth コールバック専用）

Instagram OAuth の仕様上、以下のRESTエンドポイントのみ必要：

```
POST /auth/instagram/callback   # Instagram OAuth コールバック処理
```

このエンドポイントは Instagram からのリダイレクトを受け取り、フロントエンドにトークンを返すためのものです。

## データベース設計

### 3. 必要なテーブル

#### 3.1 User テーブル

```sql
CREATE TABLE User (
  id INT PRIMARY KEY AUTO_INCREMENT,
  roleId INT,
  detailId INT UNIQUE,
  authId INT UNIQUE,
  uuid VARCHAR(255) UNIQUE DEFAULT (UUID()),
  status ENUM('publish', 'pending', 'private', 'future') DEFAULT 'publish',
  createdAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
  updatedAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)
);
```

#### 3.2 UserDetail テーブル

```sql
CREATE TABLE UserDetail (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  displayName VARCHAR(255),
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  image VARCHAR(255),
  createdAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
  updatedAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)
);
```

#### 3.3 UserAuth テーブル

```sql
CREATE TABLE UserAuth (
  id INT PRIMARY KEY AUTO_INCREMENT,
  token VARCHAR(255),
  instagramId VARCHAR(255),
  instagramAccessToken TEXT,
  instagramRefreshToken TEXT,
  createdAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
  updatedAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)
);
```

#### 3.4 UserRole テーブル

```sql
CREATE TABLE UserRole (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) UNIQUE NOT NULL,
  createdAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
  updatedAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)
);
```

## 実装要件

### 4. 環境変数

```
INSTAGRAM_CLIENT_ID=your_instagram_client_id
INSTAGRAM_CLIENT_SECRET=your_instagram_client_secret
INSTAGRAM_REDIRECT_URI=http://localhost:3000/auth/callback
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
JWT_REFRESH_EXPIRES_IN=30d
```

### 5. セキュリティ要件

- JWT トークンによる認証
- リフレッシュトークンによる自動更新
- CORS 設定
- レート制限の実装
- セキュアな Cookie 設定

### 6. エラーハンドリング

- 認証失敗時の適切なエラーレスポンス
- トークン期限切れ時の処理
- Instagram API エラー時の処理

## GraphQL スキーマ

### 7. 型定義

```graphql
type User {
  id: ID!
  uuid: String!
  detail: UserDetail
  role: UserRole
  status: Status!
  createdAt: DateTime!
  updatedAt: DateTime!
}

type UserDetail {
  id: ID!
  name: String!
  displayName: String
  email: String!
  image: String
  createdAt: DateTime!
  updatedAt: DateTime!
}

type UserAuth {
  id: ID!
  token: String
  createdAt: DateTime!
  updatedAt: DateTime!
}

type LoginResponse {
  accessToken: String!
  refreshToken: String!
  user: User!
}

type Mutation {
  instagramLogin(code: String!, state: String): LoginResponse!
  logout: Boolean!
  refreshToken: LoginResponse!
}

type Query {
  me: User
}
```

## 実装ガイド

Instagram OAuth 認証に特化した実装を行います。NestJSのPassportモジュールとJWTを組み合わせて、セキュアな認証システムを構築します。
