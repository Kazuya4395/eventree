# AI 画像解析機能仕様書

## 概要

Eventree アプリケーションの AI 画像解析機能に関するバックエンド実装仕様

## 機能要件

### 1. AI 画像解析機能

- **目的**: アップロードされた画像からイベント情報を自動抽出
- **対象**: イベントのポスター、チラシ、告知画像
- **抽出項目**:
  - イベント名
  - 開催日時
  - 開催場所
  - 主催者
  - 参加費用
  - その他のイベント詳細

### 2. 使用する AI サービス

- **Google Cloud Vision API**: OCR（文字認識）
- **Google Gemini**: 画像内容の理解と構造化
- **Azure Computer Vision**: 代替オプション

### 3. GraphQL API 設計

#### 3.1 画像解析実行

```graphql
mutation AnalyzeImage($data: AnalyzeImageInput!) {
  analyzeImage(data: $data) {
    success
    analysisId
    extractedData {
      eventName
      venue
      startDate
      endDate
      organizer
      description
      participationFee
      category
      hasParking
      rainOrShine
    }
    confidence {
      overall
      eventName
      venue
      startDate
      endDate
      organizer
      description
      participationFee
      category
    }
    rawText
    processingTime
  }
}
```

**変数例**:

```json
{
  "data": {
    "imageUrl": "https://example.com/event-poster.jpg",
    "analysisType": "EVENT_POSTER"
  }
}
```

#### 3.2 解析結果取得

```graphql
query ImageAnalysis($id: ID, $uuid: String) {
  imageAnalysis(id: $id, uuid: $uuid) {
    id
    uuid
    imageUrl
    analysisType
    status
    rawText
    extractedData {
      eventName
      venue
      startDate
      endDate
      organizer
      description
      participationFee
      category
      hasParking
      rainOrShine
    }
    confidence {
      overall
      eventName
      venue
      startDate
      endDate
      organizer
      description
      participationFee
      category
    }
    processingTime
    errorMessage
    createdAt
    completedAt
    updatedAt
  }
}
```

#### 3.3 解析履歴取得

```graphql
query MyImageAnalyses($first: Int, $after: String, $status: AnalysisStatus) {
  myImageAnalyses(first: $first, after: $after, status: $status) {
    edges {
      node {
        id
        uuid
        imageUrl
        analysisType
        status
        confidence {
          overall
        }
        extractedData {
          eventName
          venue
          startDate
        }
        createdAt
        completedAt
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

## データベース設計

### 4. 必要なテーブル

#### 4.1 ImageAnalysis テーブル

```sql
CREATE TABLE ImageAnalysis (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId INT NOT NULL,
  uuid VARCHAR(255) UNIQUE DEFAULT (UUID()),
  imageUrl VARCHAR(500) NOT NULL,
  analysisType ENUM('event_poster', 'event_flyer', 'general') DEFAULT 'general',
  status ENUM('processing', 'completed', 'failed') DEFAULT 'processing',
  rawText LONGTEXT,
  extractedData JSON,
  confidence JSON,
  processingTime INT,
  errorMessage TEXT,
  createdAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
  completedAt DATETIME(6),
  updatedAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE,
  INDEX idx_user_id (userId),
  INDEX idx_status (status),
  INDEX idx_created_at (createdAt)
);
```

#### 4.2 AIServiceUsage テーブル

```sql
CREATE TABLE AIServiceUsage (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId INT NOT NULL,
  service ENUM('google_vision', 'google_gemini', 'azure_vision') NOT NULL,
  operation VARCHAR(100) NOT NULL,
  tokensUsed INT DEFAULT 0,
  cost DECIMAL(10, 4) DEFAULT 0.0000,
  requestData JSON,
  responseData JSON,
  createdAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
  FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE,
  INDEX idx_user_id (userId),
  INDEX idx_service (service),
  INDEX idx_created_at (createdAt)
);
```

## GraphQL スキーマ

### 5. 型定義

```graphql
type ImageAnalysis {
  id: ID!
  uuid: String!
  imageUrl: String!
  analysisType: AnalysisType!
  status: AnalysisStatus!
  rawText: String
  extractedData: ExtractedEventData
  confidence: ConfidenceScores
  processingTime: Int
  errorMessage: String
  createdAt: DateTime!
  completedAt: DateTime
  updatedAt: DateTime!
}

type ExtractedEventData {
  eventName: String
  venue: String
  startDate: DateTime
  endDate: DateTime
  organizer: String
  description: String
  participationFee: Int
  category: String
  hasParking: Boolean
  rainOrShine: Boolean
}

type ConfidenceScores {
  overall: Float!
  eventName: Float
  venue: Float
  startDate: Float
  endDate: Float
  organizer: Float
  description: Float
  participationFee: Float
  category: Float
}

enum AnalysisType {
  EVENT_POSTER
  EVENT_FLYER
  GENERAL
}

enum AnalysisStatus {
  PROCESSING
  COMPLETED
  FAILED
}

input AnalyzeImageInput {
  imageUrl: String!
  analysisType: AnalysisType!
}

type AnalyzeImageResponse {
  success: Boolean!
  analysisId: String!
  extractedData: ExtractedEventData
  confidence: ConfidenceScores
  rawText: String
  processingTime: Int
}

type ImageAnalysisConnection {
  edges: [ImageAnalysisEdge!]!
  pageInfo: PageInfo!
  totalCount: Int!
}

type ImageAnalysisEdge {
  node: ImageAnalysis!
  cursor: String!
}

type Query {
  imageAnalysis(id: ID, uuid: String): ImageAnalysis

  myImageAnalyses(
    first: Int
    after: String
    status: AnalysisStatus
  ): ImageAnalysisConnection!
}

type Mutation {
  analyzeImage(data: AnalyzeImageInput!): AnalyzeImageResponse!
}
```

## AI サービス連携

### 6. Google Cloud Vision API

#### 6.1 OCR 処理

```typescript
import { ImageAnnotatorClient } from "@google-cloud/vision";

class GoogleVisionService {
  private client = new ImageAnnotatorClient();

  async extractText(imageUrl: string): Promise<{
    text: string;
    confidence: number;
  }> {
    const [result] = await this.client.textDetection(imageUrl);
    const detections = result.textAnnotations;

    if (!detections || detections.length === 0) {
      return { text: "", confidence: 0 };
    }

    const fullText = detections[0].description || "";
    const confidence = detections[0].confidence || 0;

    return { text: fullText, confidence };
  }
}
```

### 7. Google Gemini

#### 7.1 画像内容解析

```typescript
import { GoogleGenerativeAI } from "@google/generative-ai";

class GoogleGeminiService {
  private genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY!);

  async analyzeEventImage(
    imageUrl: string,
    rawText: string
  ): Promise<ExtractedEventData> {
    const model = this.genAI.getGenerativeModel({ model: "gemini-pro-vision" });

    const prompt = `
以下の画像とOCRで抽出されたテキストから、イベント情報を構造化して抽出してください。

OCRテキスト:
${rawText}

以下のJSON形式で回答してください:
{
  "eventName": "イベント名",
  "venue": "開催場所",
  "startDate": "開始日時（ISO 8601形式）",
  "endDate": "終了日時（ISO 8601形式）",
  "organizer": "主催者",
  "description": "イベントの説明",
  "participationFee": 参加費用（数値、無料の場合は0）,
  "category": "カテゴリー",
  "hasParking": 駐車場の有無（boolean）,
  "rainOrShine": 雨天決行かどうか（boolean）
}

不明な項目はnullを設定してください。JSONのみを返してください。
`;

    // 画像をBase64に変換
    const imageResponse = await fetch(imageUrl);
    const imageBuffer = await imageResponse.arrayBuffer();
    const imageBase64 = Buffer.from(imageBuffer).toString("base64");

    const imagePart = {
      inlineData: {
        data: imageBase64,
        mimeType: imageResponse.headers.get("content-type") || "image/jpeg",
      },
    };

    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    const content = response.text();

    if (!content) {
      throw new Error("Google Gemini API response is empty");
    }

    try {
      // JSONの開始と終了を見つけて抽出
      const jsonStart = content.indexOf("{");
      const jsonEnd = content.lastIndexOf("}") + 1;
      const jsonString = content.slice(jsonStart, jsonEnd);

      return JSON.parse(jsonString);
    } catch (error) {
      throw new Error("Failed to parse Google Gemini response as JSON");
    }
  }
}
```

### 8. 信頼度計算

#### 8.1 信頼度スコア算出

```typescript
interface ConfidenceCalculator {
  calculateOverallConfidence(
    extractedData: ExtractedEventData,
    ocrConfidence: number
  ): ConfidenceScores;
}

class EventDataConfidenceCalculator implements ConfidenceCalculator {
  calculateOverallConfidence(
    extractedData: ExtractedEventData,
    ocrConfidence: number
  ): ConfidenceScores {
    const scores: ConfidenceScores = {
      overall: 0,
      eventName: this.calculateFieldConfidence(extractedData.eventName),
      venue: this.calculateFieldConfidence(extractedData.venue),
      startDate: this.calculateDateConfidence(extractedData.startDate),
      endDate: this.calculateDateConfidence(extractedData.endDate),
      organizer: this.calculateFieldConfidence(extractedData.organizer),
      description: this.calculateFieldConfidence(extractedData.description),
      participationFee: this.calculateNumberConfidence(
        extractedData.participationFee
      ),
      category: this.calculateCategoryConfidence(extractedData.category),
    };

    // 全体の信頼度を計算
    const validScores = Object.values(scores).filter(
      (score) => score !== undefined && score > 0
    );
    scores.overall =
      validScores.reduce((sum, score) => sum + score, 0) / validScores.length;

    // OCR信頼度も考慮
    scores.overall = (scores.overall + ocrConfidence) / 2;

    return scores;
  }

  private calculateFieldConfidence(value: string | null): number {
    if (!value) return 0;
    if (value.length < 3) return 0.3;
    if (value.length < 10) return 0.6;
    return 0.9;
  }

  private calculateDateConfidence(date: Date | null): number {
    if (!date) return 0;
    const now = new Date();
    const diffDays = (date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);

    // 未来の日付で、1年以内なら高い信頼度
    if (diffDays > 0 && diffDays < 365) return 0.9;
    if (diffDays > 0 && diffDays < 730) return 0.7;
    return 0.3;
  }

  private calculateNumberConfidence(value: number | null): number {
    if (value === null) return 0;
    if (value === 0) return 0.8; // 無料イベントは一般的
    if (value > 0 && value < 10000) return 0.9;
    return 0.6;
  }

  private calculateCategoryConfidence(category: string | null): number {
    if (!category) return 0;

    const validCategories = [
      "music",
      "sports",
      "art",
      "food",
      "business",
      "education",
      "technology",
      "health",
      "other",
    ];

    return validCategories.includes(category.toLowerCase()) ? 0.9 : 0.5;
  }
}
```

## ビジネスロジック

### 9. 解析処理フロー

#### 9.1 非同期処理

```typescript
import { Queue, Worker } from "bullmq";

class ImageAnalysisService {
  private analysisQueue = new Queue("image-analysis");

  async analyzeImage(
    userId: number,
    imageUrl: string,
    analysisType: AnalysisType
  ): Promise<string> {
    // データベースに解析レコードを作成
    const analysis = await this.createAnalysisRecord(
      userId,
      imageUrl,
      analysisType
    );

    // キューに解析ジョブを追加
    await this.analysisQueue.add("analyze", {
      analysisId: analysis.id,
      userId,
      imageUrl,
      analysisType,
    });

    return analysis.uuid;
  }

  private async createAnalysisRecord(
    userId: number,
    imageUrl: string,
    analysisType: AnalysisType
  ): Promise<ImageAnalysis> {
    return await prisma.imageAnalysis.create({
      data: {
        userId,
        imageUrl,
        analysisType,
        status: "processing",
      },
    });
  }
}

// ワーカー処理
const worker = new Worker(
  "image-analysis",
  async (job) => {
    const { analysisId, imageUrl, analysisType } = job.data;

    try {
      // OCR処理
      const visionService = new GoogleVisionService();
      const { text: rawText, confidence: ocrConfidence } =
        await visionService.extractText(imageUrl);

      // AI解析処理
      const openaiService = new OpenAIVisionService();
      const extractedData = await openaiService.analyzeEventImage(
        imageUrl,
        rawText
      );

      // 信頼度計算
      const confidenceCalculator = new EventDataConfidenceCalculator();
      const confidence = confidenceCalculator.calculateOverallConfidence(
        extractedData,
        ocrConfidence
      );

      // 結果をデータベースに保存
      await prisma.imageAnalysis.update({
        where: { id: analysisId },
        data: {
          status: "completed",
          rawText,
          extractedData,
          confidence,
          completedAt: new Date(),
          processingTime: Date.now() - job.timestamp,
        },
      });
    } catch (error) {
      // エラー処理
      await prisma.imageAnalysis.update({
        where: { id: analysisId },
        data: {
          status: "failed",
          errorMessage: error.message,
          completedAt: new Date(),
        },
      });
    }
  },
  {
    connection: {
      host: process.env.REDIS_HOST,
      port: parseInt(process.env.REDIS_PORT || "6379"),
    },
  }
);
```

## セキュリティ要件

### 10. API キー管理

#### 10.1 環境変数

```
# Google Cloud Vision
GOOGLE_APPLICATION_CREDENTIALS=path/to/credentials.json
GOOGLE_CLOUD_PROJECT_ID=your-project-id

# Google Gemini
GOOGLE_GEMINI_API_KEY=your-gemini-api-key

# Azure Computer Vision
AZURE_COMPUTER_VISION_KEY=your-key
AZURE_COMPUTER_VISION_ENDPOINT=https://your-resource.cognitiveservices.azure.com/
```

### 11. レート制限

```typescript
// AI解析制限: 1ユーザーあたり1日10回まで
const AI_ANALYSIS_RATE_LIMIT = {
  windowMs: 24 * 60 * 60 * 1000, // 24時間
  max: 10, // 最大10回
  keyGenerator: (req: Request) => req.user?.id?.toString(),
};
```

## コスト管理

### 12. 使用量監視

#### 12.1 コスト計算

```typescript
class CostCalculator {
  private readonly GOOGLE_VISION_COST_PER_REQUEST = 0.0015; // $1.50 per 1000 requests
  private readonly OPENAI_GPT4_VISION_COST_PER_TOKEN = 0.00001; // $0.01 per 1K tokens

  calculateGoogleVisionCost(requestCount: number): number {
    return requestCount * this.GOOGLE_VISION_COST_PER_REQUEST;
  }

  calculateOpenAICost(tokenCount: number): number {
    return tokenCount * this.OPENAI_GPT4_VISION_COST_PER_TOKEN;
  }
}
```

### 13. 使用量制限

- 無料ユーザー: 月 5 回まで
- プレミアムユーザー: 月 50 回まで
- エンタープライズ: 無制限

## エラーハンドリング

### 14. エラータイプ

#### 14.1 AI サービスエラー

- API キー無効
- レート制限超過
- サービス一時停止
- 画像形式不対応

#### 14.2 処理エラー

- 画像ダウンロード失敗
- OCR 処理失敗
- JSON パース失敗
- データベース保存失敗

## 監視・ログ

### 15. メトリクス

- 解析成功率
- 平均処理時間
- AI サービス使用量
- コスト推移

### 16. アラート設定

- 解析失敗率の異常値
- API レート制限到達
- コスト予算超過
- 処理時間の異常値

## 実装ガイド

Google Cloud Vision APIとGoogle Geminiを組み合わせてAI画像解析機能を実装します。非同期処理とキューシステムを活用し、スケーラブルで効率的な画像解析システムを構築します。
