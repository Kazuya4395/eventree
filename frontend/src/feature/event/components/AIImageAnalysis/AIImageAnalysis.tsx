"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/Button";
import { Typography } from "@/components/Typography";
import type { EventFormData } from "../../schemas/eventSchema";
import styles from "./style.module.scss";
import type { LegacyReactFC } from "@/types/react";

interface AIImageAnalysisProps {
  onAnalysisComplete: (data: Partial<EventFormData>) => void;
}

export const AIImageAnalysis: LegacyReactFC<AIImageAnalysisProps> = ({
  onAnalysisComplete,
}) => {
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageRemove = () => {
    setUploadedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleAIAnalysis = async () => {
    if (!uploadedImage) return;

    setIsAnalyzing(true);
    try {
      // モックAI解析（実際の実装では画像解析APIを呼び出し）
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // サンプルデータで自動入力
      const mockAnalysisResult = {
        eventName: "春の音楽フェスティバル2024",
        description:
          "桜咲く季節に開催される音楽フェスティバル。様々なアーティストが出演し、春の訪れを音楽で祝います。",
        venue: "代々木公園イベント広場",
        category: "music",
        organizer: "音楽フェス実行委員会",
        participantCount: 500,
        participationFee: 3000,
        hasParking: true,
        rainOrShine: false,
      };

      // 親コンポーネントに解析結果を渡す
      onAnalysisComplete(mockAnalysisResult);
    } catch (error) {
      console.error("AI解析エラー:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <section className={styles.aiSection}>
      <Typography
        tag="h2"
        size="lg"
        fontWeight="bold"
        className={styles.sectionTitle}
      >
        AI画像解析 <span className={styles.aiIcon}>🤖</span>
      </Typography>
      <Typography tag="p" size="sm" className={styles.aiDescription}>
        イベントのポスターやチラシをアップロードすると、AIが自動でフォームに入力します
      </Typography>

      <div className={styles.aiContent}>
        {!imagePreview ? (
          <div className={styles.uploadArea}>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className={styles.fileInput}
              id="imageUpload"
            />
            <label htmlFor="imageUpload" className={styles.uploadLabel}>
              <div className={styles.uploadIcon}>📁</div>
              <Typography tag="p" size="md" className={styles.uploadText}>
                画像をアップロード
              </Typography>
              <Typography tag="p" size="sm" className={styles.uploadSubtext}>
                JPG, PNG, GIF (最大10MB)
              </Typography>
            </label>
          </div>
        ) : (
          <div className={styles.imagePreview}>
            <img
              src={imagePreview}
              alt="アップロード画像"
              className={styles.previewImage}
            />
            <div className={styles.imageActions}>
              <Button
                type="button"
                size="sm"
                color="base200"
                onClick={handleImageRemove}
                disabled={isAnalyzing}
              >
                <Typography size="sm">削除</Typography>
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={handleAIAnalysis}
                disabled={isAnalyzing}
                skeleton={isAnalyzing}
              >
                <Typography color="white100" size="sm">
                  {isAnalyzing ? "解析中..." : "AI解析開始"}
                </Typography>
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
