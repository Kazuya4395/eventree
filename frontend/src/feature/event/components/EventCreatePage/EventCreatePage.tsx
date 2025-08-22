"use client";

import { Typography } from "@/components/Typography";
import { AIImageAnalysis } from "../AIImageAnalysis";
import { EventCreateForm } from "../EventCreateForm";
import type { EventFormData } from "../../schemas/eventSchema";
import styles from "./style.module.scss";
import type { LegacyReactFC } from "@/types/react";

interface EventCreatePageProps {
  onSubmit: (data: EventFormData) => void;
  isLoading?: boolean;
}

export const EventCreatePage: LegacyReactFC<EventCreatePageProps> = ({
  onSubmit,
  isLoading = false,
}) => {
  const handleAIAnalysisComplete = (data: Partial<EventFormData>) => {
    // AI解析結果をEventCreateFormに渡すためのコールバック
    // この関数は EventCreateForm に ref を使って渡すか、
    // 状態管理ライブラリを使用して実装する必要があります
    console.log("AI解析完了:", data);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Typography
          tag="h1"
          size="xxl"
          color="primary300"
          fontWeight="bold"
          className={styles.title}
        >
          イベント作成
        </Typography>
        <Typography tag="p" size="md" className={styles.description}>
          新しいイベントを作成します。必須項目を入力してください。
        </Typography>
      </div>

      {/* AI画像解析セクション */}
      <AIImageAnalysis onAnalysisComplete={handleAIAnalysisComplete} />

      {/* イベント作成フォーム */}
      <EventCreateForm onSubmit={onSubmit} isLoading={isLoading} />
    </div>
  );
};
