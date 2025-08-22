# 実装制約とアーキテクチャガイドライン

## 概要

このドキュメントでは、EventTreeバックエンドの実装において確立された制約とアーキテクチャパターンを定義します。これらの制約は、コードの一貫性、保守性、および拡張性を確保するために設けられています。

## アーキテクチャ原則

### 1. レイヤー分離の原則

#### サービス層（Service Layer）

- **責務**: データアクセスのみ
- **制約**:
  - ビジネスロジックを含めない
  - バリデーションを行わない
  - アクセス制御を行わない
  - PrismaのCRUD操作の薄いラッパーとして機能する

#### リゾルバ層（Resolver Layer）

- **責務**: 最小限のビジネスロジックとアクセス制御
- **制約**:
  - 複雑なバリデーションは行わない（スキーマ側で実装）
  - 生成された型のみを使用する
  - カスタム入力型を定義しない

#### スキーマ層（Schema Layer）

- **責務**: データバリデーションと型定義
- **制約**:
  - すべてのバリデーションはスキーマレベルで実装する
  - Prismaから自動生成された型を活用する

## 実装制約

### 1. サービス層の制約

```typescript
// ✅ 正しい実装例
@Injectable()
export class EventService {
  constructor(private prisma: PrismaService) {}

  async findFirst(args: Prisma.EventFindFirstArgs) {
    return this.prisma.event.findFirst(args);
  }

  async create(args: Prisma.EventCreateArgs) {
    return this.prisma.event.create(args);
  }
}

// ❌ 避けるべき実装例
@Injectable()
export class EventService {
  async createEvent(userId: number, input: CustomInput) {
    // バリデーション - サービス層では行わない
    if (!input.title) {
      throw new BadRequestException("Title is required");
    }

    // 複雑なビジネスロジック - サービス層では行わない
    const processedData = this.processEventData(input);

    return this.prisma.event.create({ data: processedData });
  }
}
```

### 2. リゾルバ層の制約

```typescript
// ✅ 正しい実装例
@Resolver(() => Event)
export class EventResolver {
  @Query(() => Event, { nullable: true })
  event(@Args() args: FindFirstEventArgs) {
    return this.eventService.findFirst({
      ...args,
      where: { ...args.where, status: "published" },
      include: { user: true, category: true },
    });
  }

  @Mutation(() => Event, { nullable: true })
  @UseGuards(JwtAuthGuard)
  async createEvent(@Args() args: CreateOneEventArgs, @Context() context: any) {
    const userId = context.req.user.id;
    return this.eventService.create({
      data: {
        ...args.data,
        user: { connect: { id: userId } },
      },
    });
  }
}

// ❌ 避けるべき実装例
@Resolver(() => Event)
export class EventResolver {
  // カスタム入力型の定義 - 避ける
  @InputType()
  export class CustomEventInput {
    @Field()
    title: string;
  }

  // 複雑なバリデーション - スキーマ側で実装すべき
  @Mutation(() => Event)
  async createEvent(@Args('data') data: CustomEventInput) {
    if (!data.title || data.title.length > 255) {
      throw new BadRequestException('Invalid title');
    }
    // ...
  }
}
```

### 3. 型使用の制約

#### 使用すべき型

- `@generated/prisma-nestjs-graphql`から生成された型
- Prismaの標準Args型（`FindFirstArgs`, `CreateArgs`など）
- 標準的なNestJS/GraphQLデコレータ

#### 避けるべき型

- カスタム入力型の定義
- 独自のConnection/Edge型（生成された型を使用）
- 複雑なカスタムバリデーション型

### 4. エラーハンドリングの制約

```typescript
// ✅ 正しい実装例
@Mutation(() => Event, { nullable: true })
@UseGuards(JwtAuthGuard)
async updateEvent(@Args() args: UpdateOneEventArgs, @Context() context: any) {
  const userId = context.req.user.id;

  // 最小限のアクセス制御のみ
  const existingEvent = await this.eventService.findUnique({
    where: args.where,
  });

  if (existingEvent?.userId !== userId) {
    throw new Error("Unauthorized");
  }

  return this.eventService.update(args);
}

// ❌ 避けるべき実装例
async updateEvent(args: UpdateArgs) {
  // 複雑なバリデーション - スキーマ側で実装すべき
  if (args.data.title && args.data.title.length > 255) {
    throw new BadRequestException('Title too long');
  }

  if (args.data.startDate && args.data.startDate < new Date()) {
    throw new BadRequestException('Start date must be in future');
  }

  // 複雑なビジネスロジック - 避ける
  const processedData = await this.complexBusinessLogic(args.data);

  return this.eventService.update({ ...args, data: processedData });
}
```

## ファイル構成の制約

### ディレクトリ構造

```
src/
├── services/           # データアクセス層
│   ├── event.service.ts
│   └── *.service.ts
├── resolvers/          # GraphQLリゾルバ層
│   ├── event.resolver.ts
│   └── *.resolver.ts
├── @generated/         # Prisma生成ファイル（編集禁止）
│   └── prisma-nestjs-graphql/
└── modules/           # NestJSモジュール
    └── *.module.ts
```

### ファイル命名規則

- サービス: `{entity}.service.ts`
- リゾルバ: `{entity}.resolver.ts`
- モジュール: `{entity}.module.ts`

## 依存関係の制約

### 許可される依存関係

- `@nestjs/common`, `@nestjs/graphql`
- `@prisma/client`
- 生成された型（`@generated`フォルダ）
- 標準的なNestJSガード、デコレータ

### 避けるべき依存関係

- 外部バリデーションライブラリ（class-validator等）
- 複雑なビジネスロジックライブラリ
- カスタムGraphQL型定義ライブラリ

## パフォーマンスの制約

### クエリ最適化

- 必要な関連データのみを`include`で取得
- N+1問題を避けるため、適切な`include`を使用
- 大量データの場合は適切なページネーションを実装

### キャッシュ戦略

- 公開データには適切なキャッシュヒントを設定
- プライベートデータはキャッシュしない

## セキュリティ制約

### 認証・認可

- 認証が必要なエンドポイントには`@UseGuards(JwtAuthGuard)`を使用
- 所有者チェックは最小限のロジックで実装
- 複雑な権限制御はスキーマレベルで実装

### データアクセス制御

- 公開クエリでは`status: "published"`フィルタを適用
- ユーザー固有データには`userId`フィルタを適用

## 今後の拡張における注意点

1. **新しいエンティティの追加**
   - 同じパターンでサービスとリゾルバを実装
   - 生成された型のみを使用
   - 複雑なロジックはスキーマ側で実装

2. **既存機能の拡張**
   - 既存の制約を破らないよう注意
   - 新しいカスタム型の定義は避ける
   - ビジネスロジックの追加はリゾルバ層で最小限に

3. **パフォーマンス改善**
   - サービス層の変更は避け、リゾルバ層でクエリ最適化
   - 必要に応じてキャッシュ戦略を追加

## まとめ

これらの制約は、コードベースの一貫性と保守性を確保するために設けられています。新しい機能の実装や既存機能の修正を行う際は、必ずこれらの制約に従って実装してください。

制約に関する疑問や例外的な実装が必要な場合は、チーム内で議論し、このドキュメントの更新を検討してください。
