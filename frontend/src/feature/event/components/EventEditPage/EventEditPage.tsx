"use client";

import { useState } from "react";
import { Typography } from "@/components/Typography";
import { AIImageAnalysis } from "../AIImageAnalysis";
import { EventCreateForm } from "../EventCreateForm";
import { EventFormData } from "../../schemas/eventSchema";
import styles from "./style.module.scss";

interface EventEditPageProps {
  initialData: EventFormData;
  eventId: string;
}

export function EventEditPage({ initialData, eventId }: EventEditPageProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleAIAnalysisComplete = (analysisData: Partial<EventFormData>) => {
    // AI分析結果をフォームに反映する処理
    // 実際の実装では、フォームの値を更新する必要があります
    console.log("AI分析結果:", analysisData);
  };

  const handleFormSubmit = async (data: EventFormData) => {
    setIsLoading(true);
    try {
      // 実際のAPI呼び出しをここに実装
      console.log("イベント更新データ:", { ...data, id: eventId });

      // モックAPI呼び出し
      await new Promise((resolve) => setTimeout(resolve, 1000));

      alert("イベントが正常に更新されました！");
    } catch (error) {
      console.error("イベント更新エラー:", error);
      alert("イベントの更新に失敗しました。");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Typography tag="h1" size="xxl" className={styles.title}>
          イベント編集
        </Typography>
        <Typography size="md" className={styles.description}>
          イベント情報を編集してください。AI画像解析を使用して、画像から自動的に情報を抽出することも可能です。
        </Typography>
      </div>

      <div className={styles.content}>
        <AIImageAnalysis onAnalysisComplete={handleAIAnalysisComplete} />

        <EventCreateForm
          onSubmit={handleFormSubmit}
          isLoading={isLoading}
          initialData={initialData}
          mode="edit"
        />
      </div>
    </div>
  );
}
