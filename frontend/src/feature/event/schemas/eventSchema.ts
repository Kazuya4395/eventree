import { z } from "zod";

export const eventSchema = z.object({
  // 必須フィールド
  venue: z.string().min(1, "開催地は必須です"),
  startDate: z.date({
    message: "開始日時は必須です",
  }),
  endDate: z.date({
    message: "終了日時は必須です",
  }),
  eventName: z.string().min(1, "イベント名は必須です"),
  description: z.string().min(1, "概要は必須です"),
  organizer: z.string().min(1, "主催者は必須です"),

  // 任意フィールド
  category: z.string().optional(),
  thumbnail: z.string().optional(),
  hasParking: z.boolean().optional(),
  rainOrShine: z.boolean().optional(),
  participantCount: z
    .number()
    .min(0, "参加人数は0以上である必要があります")
    .optional(),
  participationFee: z
    .number()
    .min(0, "参加費用は0以上である必要があります")
    .optional(),

  // 課金発生フィールド
  isPrivate: z.boolean().optional(),
  slug: z.string().optional(),
  hideAds: z.boolean().optional(),
});

export type EventFormData = z.infer<typeof eventSchema>;

// カテゴリーの選択肢
export const eventCategories = [
  { value: "music", label: "音楽" },
  { value: "sports", label: "スポーツ" },
  { value: "art", label: "アート" },
  { value: "food", label: "グルメ" },
  { value: "business", label: "ビジネス" },
  { value: "education", label: "教育" },
  { value: "technology", label: "テクノロジー" },
  { value: "health", label: "健康" },
  { value: "other", label: "その他" },
] as const;
