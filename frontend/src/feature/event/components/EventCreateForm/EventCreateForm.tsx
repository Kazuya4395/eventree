"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/Button";
import { Typography } from "@/components/Typography";
import { Input } from "@/components/Input";
import { Select } from "@/components/Select";
import { Toggle } from "@/components/Toggle";
import { CheckBox } from "@/components/CheckBox";
import { AIImageAnalysis } from "../AIImageAnalysis";
import { PaymentConfirmDialog } from "../PaymentConfirmDialog";
import {
  eventSchema,
  type EventFormData,
  eventCategories,
} from "../../schemas/eventSchema";
import styles from "./style.module.scss";
import type { LegacyReactFC } from "@/types/react";

interface EventCreateFormProps {
  onSubmit: (data: EventFormData) => void;
  isLoading?: boolean;
  initialData?: Partial<EventFormData>;
  mode?: "create" | "edit";
}

export const EventCreateForm: LegacyReactFC<EventCreateFormProps> = ({
  onSubmit,
  isLoading = false,
  initialData,
  mode = "create",
}) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState<EventFormData | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isDirty },
    setValue,
    watch,
  } = useForm<EventFormData>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      hasParking: false,
      rainOrShine: false,
      isPrivate: false,
      hideAds: false,
      ...initialData,
    },
  });

  const handleDateChange =
    (field: "startDate" | "endDate") =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const dateValue = e.target.value;
      if (dateValue) {
        setValue(field, new Date(dateValue));
      }
    };

  const handleNumberChange =
    (field: "participantCount" | "participationFee") =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      if (value === "") {
        setValue(field, undefined);
      } else {
        const numValue = parseInt(value, 10);
        if (!isNaN(numValue)) {
          setValue(field, numValue);
        }
      }
    };

  const handleAIAnalysisComplete = (data: Partial<EventFormData>) => {
    // フォームに自動入力
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined) {
        setValue(key as keyof EventFormData, value);
      }
    });
  };

  const handleFormSubmit = (data: EventFormData) => {
    setFormData(data);
    setIsDialogOpen(true);
  };

  const handleDialogConfirm = () => {
    if (formData) {
      onSubmit(formData);
      setIsDialogOpen(false);
    }
  };

  const handleDialogClose = () => {
    setIsDialogOpen(false);
    setFormData(null);
  };

  return (
    <>
      <form onSubmit={handleSubmit(handleFormSubmit)} className={styles.form}>
        {/* 基本情報セクション */}
        <section className={styles.section}>
          <Typography
            tag="h2"
            size="lg"
            fontWeight="bold"
            className={styles.sectionTitle}
          >
            基本情報
          </Typography>

          <div className={styles.field}>
            <label htmlFor="eventName" className={styles.label}>
              イベント名 <span className={styles.required}>*</span>
            </label>
            <Input
              id="eventName"
              type="text"
              status={errors.eventName ? "error" : "default"}
              wide
              {...register("eventName")}
            />
            {errors.eventName && (
              <span className={styles.errorMessage}>
                {errors.eventName.message}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="description" className={styles.label}>
              概要 <span className={styles.required}>*</span>
            </label>
            <textarea
              id="description"
              rows={4}
              className={`${styles.textarea} ${errors.description ? styles.error : ""}`}
              {...register("description")}
            />
            {errors.description && (
              <span className={styles.errorMessage}>
                {errors.description.message}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="thumbnail" className={styles.label}>
              サムネイル画像URL
            </label>
            <Input id="thumbnail" type="url" wide {...register("thumbnail")} />
          </div>

          <div className={styles.field}>
            <label htmlFor="venue" className={styles.label}>
              開催地 <span className={styles.required}>*</span>
            </label>
            <Input
              id="venue"
              type="text"
              status={errors.venue ? "error" : "default"}
              wide
              {...register("venue")}
            />
            {errors.venue && (
              <span className={styles.errorMessage}>
                {errors.venue.message}
              </span>
            )}
          </div>

          <div className={styles.fieldRow}>
            <div className={styles.field}>
              <label htmlFor="startDate" className={styles.label}>
                開始日時 <span className={styles.required}>*</span>
              </label>
              <Input
                id="startDate"
                type="datetime-local"
                status={errors.startDate ? "error" : "default"}
                wide
                onChange={handleDateChange("startDate")}
                {...register("startDate")}
              />
              {errors.startDate && (
                <span className={styles.errorMessage}>
                  {errors.startDate.message}
                </span>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="endDate" className={styles.label}>
                終了日時 <span className={styles.required}>*</span>
              </label>
              <Input
                id="endDate"
                type="datetime-local"
                status={errors.endDate ? "error" : "default"}
                wide
                onChange={handleDateChange("endDate")}
                {...register("endDate")}
              />
              {errors.endDate && (
                <span className={styles.errorMessage}>
                  {errors.endDate.message}
                </span>
              )}
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="category" className={styles.label}>
              カテゴリー
            </label>
            <Select id="category" wide {...register("category")}>
              <option value="">カテゴリーを選択してください</option>
              {eventCategories.map((category) => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </Select>
          </div>

          <div className={styles.field}>
            <label htmlFor="organizer" className={styles.label}>
              主催者 <span className={styles.required}>*</span>
            </label>
            <Input
              id="organizer"
              type="text"
              status={errors.organizer ? "error" : "default"}
              wide
              {...register("organizer")}
            />
            {errors.organizer && (
              <span className={styles.errorMessage}>
                {errors.organizer.message}
              </span>
            )}
          </div>
        </section>

        {/* 詳細情報セクション */}
        <section className={styles.section}>
          <Typography
            tag="h2"
            size="lg"
            fontWeight="bold"
            className={styles.sectionTitle}
          >
            詳細情報
          </Typography>

          <div className={styles.fieldRow}>
            <div className={styles.field}>
              <label htmlFor="participantCount" className={styles.label}>
                参加人数
              </label>
              <Input
                id="participantCount"
                type="number"
                min="0"
                status={errors.participantCount ? "error" : "default"}
                wide
                onChange={handleNumberChange("participantCount")}
                {...register("participantCount")}
              />
              {errors.participantCount && (
                <span className={styles.errorMessage}>
                  {errors.participantCount.message}
                </span>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="participationFee" className={styles.label}>
                参加費用（円）
              </label>
              <Input
                id="participationFee"
                type="number"
                min="0"
                status={errors.participationFee ? "error" : "default"}
                wide
                onChange={handleNumberChange("participationFee")}
                {...register("participationFee")}
              />
              {errors.participationFee && (
                <span className={styles.errorMessage}>
                  {errors.participationFee.message}
                </span>
              )}
            </div>
          </div>

          <div className={styles.checkboxGroup}>
            <CheckBox id="hasParking" {...register("hasParking")}>
              駐車場あり
            </CheckBox>
            <CheckBox id="rainOrShine" {...register("rainOrShine")}>
              雨天決行
            </CheckBox>
          </div>
        </section>

        {/* プレミアム機能セクション */}
        <section className={styles.section}>
          <Typography
            tag="h2"
            size="lg"
            fontWeight="bold"
            className={styles.sectionTitle}
          >
            プレミアム機能 <span className={styles.premium}>💎</span>
          </Typography>
          <Typography tag="p" size="sm" className={styles.premiumNote}>
            以下の機能は課金が発生します
          </Typography>

          <div className={styles.field}>
            <label htmlFor="slug" className={styles.label}>
              カスタムURL（¥100）
            </label>
            <Input
              id="slug"
              type="text"
              placeholder="my-awesome-event"
              wide
              {...register("slug")}
            />
          </div>

          <div className={styles.toggleGroup}>
            <div className={styles.toggleField}>
              <label htmlFor="isPrivate" className={styles.toggleLabel}>
                プライベート公開（¥100）
              </label>
              <Toggle id="isPrivate" {...register("isPrivate")} />
            </div>
            <div className={styles.toggleField}>
              <label htmlFor="hideAds" className={styles.toggleLabel}>
                広告非表示（¥300）
              </label>
              <Toggle id="hideAds" {...register("hideAds")} />
            </div>
            {/* <div className={styles.toggleField}>
              <label htmlFor="vendor" className={styles.toggleLabel}>
                出店者登録（¥1,000）
              </label>
              <Toggle id="vendor" {...register("hideAds")} />
            </div> */}
            {/* <div className={styles.toggleField}>
              <label htmlFor="queueTicket" className={styles.toggleLabel}>
                整理券機能（¥1,000）
              </label>
              <Toggle id="queueTicket" {...register("hideAds")} />
            </div> */}
          </div>
        </section>

        <div className={styles.actions}>
          <Button
            type="submit"
            size="lg"
            wide
            disabled={!isDirty || !isValid || isLoading}
            skeleton={isLoading}
          >
            <Typography color="white100" size="md">
              {isLoading
                ? mode === "edit"
                  ? "更新中..."
                  : "作成中..."
                : mode === "edit"
                  ? "イベントを更新"
                  : "イベントを作成"}
            </Typography>
          </Button>
        </div>
      </form>

      {formData && (
        <PaymentConfirmDialog
          isOpen={isDialogOpen}
          onClose={handleDialogClose}
          onConfirm={handleDialogConfirm}
          eventData={formData}
          isLoading={isLoading}
        />
      )}
    </>
  );
};
