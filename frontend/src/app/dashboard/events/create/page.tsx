"use client";

import { useState } from "react";
import { EventCreatePage } from "@/feature/event/components/EventCreatePage";
import { DashboardLayout } from "@/feature/shared/components/DashboardLayout";
import type { EventFormData } from "@/feature/event/schemas/eventSchema";

export default function CreateEventPage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: EventFormData) => {
    setIsLoading(true);

    try {
      // TODO: APIエンドポイントにデータを送信
      console.log("イベントデータ:", data);

      // 仮の処理時間をシミュレート
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // 成功時の処理
      alert("イベントが正常に作成されました！");
    } catch (error) {
      console.error("イベント作成エラー:", error);
      alert("イベントの作成に失敗しました。もう一度お試しください。");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <EventCreatePage onSubmit={handleSubmit} isLoading={isLoading} />
    </DashboardLayout>
  );
}
