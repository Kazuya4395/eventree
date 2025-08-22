# ファイルアップロード機能仕様書

## 概要

Eventree アプリケーションのファイルアップロード機能に関するバックエンド実装仕様

## 機能要件

### 1. 対応ファイル

- **画像ファイル**: JPEG, PNG, WebP
- **用途**: イベントのサムネイル画像
- **最大サイズ**: 5MB
- **最大解像度**: 2048x2048px

### 2. アップロード先

- **開発環境**: ローカルストレージ
- **本番環境**: Google Cloud Storage または AWS S3

### 3. API 設計

#### 3.1 GraphQL Mutation（推奨）

**ファイルアップロード**:

```graphql
mutation UploadFile($file: Upload!, $type: FileType!) {
  uploadFile(file: $file, type: $type) {
    success
    url
    filename
    size
    mimetype
    width
    height
  }
}
```

**画像最適化**:

```graphql
mutation OptimizeImage($data: FileOptimizeInput!) {
  optimizeImage(data: $data) {
    success
    originalUrl
    optimizedUrl
    size
  }
}
```

**ファイル削除**:

```graphql
mutation DeleteFile($url: String!) {
  deleteFile(url: $url)
}
```

**アップロードファイル一覧取得**:

```graphql
query UploadedFiles(
  $type: FileType
  $status: FileStatus
  $first: Int
  $after: String
) {
  uploadedFiles(type: $type, status: $status, first: $first, after: $after) {
    edges {
      node {
        id
        filename
        originalName
        url
        type
        size
        width
        height
        isOptimized
        optimizedUrl
        status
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

#### 3.2 REST エンドポイント（代替手段）

GraphQLでファイルアップロードが困難な場合の代替手段として、以下のRESTエンドポイントも提供：

```
POST /upload/image              # ファイルアップロード（multipart/form-data）
```

**リクエスト**: multipart/form-data

```
Content-Type: multipart/form-data

file: [画像ファイル]
type: "event_thumbnail" | "user_avatar"
```

**レスポンス**:

```json
{
  "success": true,
  "url": "string",
  "filename": "string",
  "size": "number",
  "mimetype": "string",
  "width": "number",
  "height": "number"
}
```

**注意**: GraphQLのUpload scalarを使用したファイルアップロードを優先し、RESTエンドポイントは補助的な用途で使用します。

## データベース設計

### 4. 必要なテーブル

#### 4.1 UploadedFile テーブル

```sql
CREATE TABLE UploadedFile (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId INT,
  filename VARCHAR(255) NOT NULL,
  originalName VARCHAR(255) NOT NULL,
  mimetype VARCHAR(100) NOT NULL,
  size INT NOT NULL,
  url VARCHAR(500) NOT NULL,
  type ENUM('event_thumbnail', 'user_avatar', 'other') NOT NULL,
  width INT,
  height INT,
  isOptimized BOOLEAN DEFAULT FALSE,
  optimizedUrl VARCHAR(500),
  status ENUM('uploading', 'completed', 'failed', 'deleted') DEFAULT 'uploading',
  createdAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
  updatedAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  FOREIGN KEY (userId) REFERENCES User(id) ON DELETE SET NULL,
  INDEX idx_user_id (userId),
  INDEX idx_type (type),
  INDEX idx_status (status),
  INDEX idx_created_at (createdAt)
);
```

## GraphQL スキーマ

### 5. 型定義

```graphql
type UploadedFile {
  id: ID!
  filename: String!
  originalName: String!
  mimetype: String!
  size: Int!
  url: String!
  type: FileType!
  width: Int
  height: Int
  isOptimized: Boolean!
  optimizedUrl: String
  status: FileStatus!
  createdAt: DateTime!
  updatedAt: DateTime!
}

enum FileType {
  EVENT_THUMBNAIL
  USER_AVATAR
  OTHER
}

enum FileStatus {
  UPLOADING
  COMPLETED
  FAILED
  DELETED
}

type FileUploadResponse {
  success: Boolean!
  url: String!
  filename: String!
  size: Int!
  mimetype: String!
  width: Int
  height: Int
}

type FileOptimizeResponse {
  success: Boolean!
  originalUrl: String!
  optimizedUrl: String!
  size: Int!
}

input FileOptimizeInput {
  url: String!
  width: Int
  height: Int
  quality: Int
}

type Query {
  uploadedFiles(
    type: FileType
    status: FileStatus
    first: Int
    after: String
  ): FileConnection!
}

type Mutation {
  uploadFile(file: Upload!, type: FileType!): FileUploadResponse!
  optimizeImage(data: FileOptimizeInput!): FileOptimizeResponse!
  deleteFile(url: String!): Boolean!
}

type FileConnection {
  edges: [FileEdge!]!
  pageInfo: PageInfo!
  totalCount: Int!
}

type FileEdge {
  node: UploadedFile!
  cursor: String!
}
```

## ビジネスロジック

### 6. バリデーション

#### 6.1 ファイル形式チェック

```typescript
const ALLOWED_MIMETYPES = ["image/jpeg", "image/png", "image/webp"];

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_RESOLUTION = 2048;

function validateImageFile(file: File): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!ALLOWED_MIMETYPES.includes(file.mimetype)) {
    errors.push("サポートされていないファイル形式です");
  }

  if (file.size > MAX_FILE_SIZE) {
    errors.push("ファイルサイズが大きすぎます（最大5MB）");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
```

#### 6.2 画像解像度チェック

```typescript
import sharp from "sharp";

async function validateImageResolution(buffer: Buffer): Promise<{
  isValid: boolean;
  width: number;
  height: number;
  errors: string[];
}> {
  const errors: string[] = [];
  const metadata = await sharp(buffer).metadata();

  const width = metadata.width || 0;
  const height = metadata.height || 0;

  if (width > MAX_RESOLUTION || height > MAX_RESOLUTION) {
    errors.push(
      `画像解像度が大きすぎます（最大${MAX_RESOLUTION}x${MAX_RESOLUTION}px）`
    );
  }

  return {
    isValid: errors.length === 0,
    width,
    height,
    errors,
  };
}
```

### 7. ファイル処理

#### 7.1 ファイル名生成

```typescript
import { v4 as uuidv4 } from "uuid";
import path from "path";

function generateFilename(originalName: string, userId: number): string {
  const ext = path.extname(originalName);
  const timestamp = Date.now();
  const uuid = uuidv4().substring(0, 8);

  return `${userId}_${timestamp}_${uuid}${ext}`;
}
```

#### 7.2 画像最適化

```typescript
import sharp from "sharp";

async function optimizeImage(
  inputBuffer: Buffer,
  options: {
    width?: number;
    height?: number;
    quality?: number;
  }
): Promise<Buffer> {
  let pipeline = sharp(inputBuffer);

  if (options.width || options.height) {
    pipeline = pipeline.resize(options.width, options.height, {
      fit: "inside",
      withoutEnlargement: true,
    });
  }

  pipeline = pipeline.jpeg({
    quality: options.quality || 85,
    progressive: true,
  });

  return pipeline.toBuffer();
}
```

### 8. ストレージ処理

#### 8.1 ローカルストレージ（開発環境）

```typescript
import fs from "fs/promises";
import path from "path";

class LocalStorage {
  private uploadDir = "./uploads";

  async uploadFile(filename: string, buffer: Buffer): Promise<string> {
    await fs.mkdir(this.uploadDir, { recursive: true });
    const filePath = path.join(this.uploadDir, filename);
    await fs.writeFile(filePath, buffer);

    return `/uploads/${filename}`;
  }

  async deleteFile(filename: string): Promise<void> {
    const filePath = path.join(this.uploadDir, filename);
    await fs.unlink(filePath);
  }
}
```

#### 8.2 Google Cloud Storage（本番環境）

```typescript
import { Storage } from "@google-cloud/storage";

class GCSStorage {
  private storage = new Storage();
  private bucketName = process.env.GCS_BUCKET_NAME!;

  async uploadFile(
    filename: string,
    buffer: Buffer,
    mimetype: string
  ): Promise<string> {
    const bucket = this.storage.bucket(this.bucketName);
    const file = bucket.file(filename);

    await file.save(buffer, {
      metadata: {
        contentType: mimetype,
      },
    });

    return `https://storage.googleapis.com/${this.bucketName}/${filename}`;
  }

  async deleteFile(filename: string): Promise<void> {
    const bucket = this.storage.bucket(this.bucketName);
    const file = bucket.file(filename);
    await file.delete();
  }
}
```

## セキュリティ要件

### 9. ファイルアップロードセキュリティ

#### 9.1 ファイル検証

- MIME タイプの検証
- ファイルヘッダーの検証（マジックナンバー）
- ファイルサイズ制限
- ファイル名のサニタイズ

#### 9.2 アクセス制御

- 認証済みユーザーのみアップロード可能
- ユーザーは自分がアップロードしたファイルのみ削除可能
- 適切な CORS 設定

#### 9.3 悪意のあるファイル対策

```typescript
import fileType from "file-type";

async function validateFileType(
  buffer: Buffer,
  expectedMimetype: string
): Promise<boolean> {
  const detectedType = await fileType.fromBuffer(buffer);

  if (!detectedType) {
    return false;
  }

  return detectedType.mime === expectedMimetype;
}
```

### 10. レート制限

```typescript
// アップロード制限: 1ユーザーあたり1時間に20ファイルまで
const UPLOAD_RATE_LIMIT = {
  windowMs: 60 * 60 * 1000, // 1時間
  max: 20, // 最大20ファイル
  keyGenerator: (req: Request) => req.user?.id?.toString() || req.ip,
};
```

## パフォーマンス要件

### 11. 画像最適化戦略

#### 11.1 自動リサイズ

- サムネイル用: 300x300px
- 中サイズ: 800x600px
- 大サイズ: 1200x900px

#### 11.2 WebP 変換

```typescript
async function convertToWebP(
  inputBuffer: Buffer,
  quality: number = 85
): Promise<Buffer> {
  return sharp(inputBuffer).webp({ quality }).toBuffer();
}
```

### 12. CDN 配信

- CloudFlare または AWS CloudFront を使用
- 画像の自動最適化
- キャッシュ設定（1 年間）

## エラーハンドリング

### 13. エラータイプ

#### 13.1 バリデーションエラー

- ファイル形式不正
- ファイルサイズ超過
- 解像度超過

#### 13.2 アップロードエラー

- ストレージ容量不足
- ネットワークエラー
- 権限エラー

#### 13.3 処理エラー

- 画像処理失敗
- データベース保存失敗

### 14. エラーレスポンス

```json
{
  "success": false,
  "error": {
    "code": "INVALID_FILE_TYPE",
    "message": "サポートされていないファイル形式です",
    "details": {
      "allowedTypes": ["image/jpeg", "image/png", "image/webp"],
      "receivedType": "image/gif"
    }
  }
}
```

## 監視・ログ

### 15. メトリクス

- アップロード成功率
- 平均アップロード時間
- ストレージ使用量
- エラー発生率

### 16. ログ出力

- ファイルアップロード開始・完了
- エラー発生時の詳細情報
- 不正ファイルのアップロード試行
- ストレージ操作ログ

## 環境変数

### 17. 設定項目

```
# ストレージ設定
STORAGE_TYPE=local|gcs|s3
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880

# Google Cloud Storage
GCS_BUCKET_NAME=eventree-uploads
GCS_PROJECT_ID=your-project-id
GOOGLE_APPLICATION_CREDENTIALS=path/to/credentials.json

# AWS S3
AWS_S3_BUCKET=eventree-uploads
AWS_REGION=ap-northeast-1
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key

# CDN
CDN_BASE_URL=https://cdn.eventree.com
```

## 実装ガイド

NestJSとGoogle Cloud Storageを組み合わせてファイルアップロード機能を実装します。GraphQLのUpload scalarとRESTエンドポイントの両方をサポートし、セキュアで効率的なファイル処理システムを構築します。
