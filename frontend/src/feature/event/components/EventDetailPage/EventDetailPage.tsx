import { Typography } from "@/components/Typography";
import { dayjs } from "@/libs/dayjs";
import { eventCategories, type EventFormData } from "../../schemas/eventSchema";
import styles from "./style.module.scss";
import type { LegacyReactFC } from "@/types/react";

interface EventDetailPageProps {
  event: EventFormData & { id: string };
}

export const EventDetailPage: LegacyReactFC<EventDetailPageProps> = ({
  event,
}) => {
  const getCategoryLabel = (categoryValue?: string) => {
    if (!categoryValue) return null;
    const category = eventCategories.find((cat) => cat.value === categoryValue);
    return category?.label;
  };

  const formatDateTime = (date: Date) => {
    return dayjs(date).format("YYYY年MM月DD日（ddd） HH:mm");
  };

  const formatPrice = (price?: number) => {
    if (price === undefined || price === 0) return "無料";
    return `¥${price.toLocaleString()}`;
  };

  return (
    <div className={styles.container}>
      {/* サムネイル画像 */}
      {event.thumbnail && (
        <div className={styles.thumbnailContainer}>
          <img
            src={event.thumbnail}
            alt={event.eventName}
            className={styles.thumbnail}
          />
        </div>
      )}

      {/* イベント基本情報 */}
      <div className={styles.header}>
        <div className={styles.categoryAndDate}>
          {event.category && (
            <span className={styles.category}>
              {getCategoryLabel(event.category)}
            </span>
          )}
          <Typography size="sm" color="gray60">
            {formatDateTime(event.startDate)}
          </Typography>
        </div>

        <Typography
          tag="h1"
          size="xxl"
          fontWeight="bold"
          className={styles.title}
        >
          {event.eventName}
        </Typography>

        <Typography size="md" color="gray80" className={styles.organizer}>
          主催：{event.organizer}
        </Typography>
      </div>

      {/* イベント詳細情報 */}
      <div className={styles.content}>
        <div className={styles.section}>
          <Typography
            tag="h2"
            size="lg"
            fontWeight="bold"
            className={styles.sectionTitle}
          >
            イベント概要
          </Typography>
          <Typography size="md" className={styles.description}>
            {event.description}
          </Typography>
        </div>

        <div className={styles.section}>
          <Typography
            tag="h2"
            size="lg"
            fontWeight="bold"
            className={styles.sectionTitle}
          >
            開催情報
          </Typography>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <Typography size="sm" fontWeight="bold" color="gray80">
                開催日時
              </Typography>
              <Typography size="md">
                {formatDateTime(event.startDate)} 〜{" "}
                {formatDateTime(event.endDate)}
              </Typography>
            </div>

            <div className={styles.infoItem}>
              <Typography size="sm" fontWeight="bold" color="gray80">
                開催場所
              </Typography>
              <Typography size="md">{event.venue}</Typography>
            </div>

            <div className={styles.infoItem}>
              <Typography size="sm" fontWeight="bold" color="gray80">
                参加費用
              </Typography>
              <Typography size="md" fontWeight="bold" color="primary">
                {formatPrice(event.participationFee)}
              </Typography>
            </div>

            {event.participantCount !== undefined && (
              <div className={styles.infoItem}>
                <Typography size="sm" fontWeight="bold" color="gray80">
                  定員
                </Typography>
                <Typography size="md">{event.participantCount}名</Typography>
              </div>
            )}
          </div>
        </div>

        {/* 追加情報 */}
        {(event.hasParking !== undefined ||
          event.rainOrShine !== undefined) && (
          <div className={styles.section}>
            <Typography
              tag="h2"
              size="lg"
              fontWeight="bold"
              className={styles.sectionTitle}
            >
              その他の情報
            </Typography>
            <div className={styles.additionalInfo}>
              {event.hasParking !== undefined && (
                <div className={styles.infoTag}>
                  <Typography size="sm">
                    {event.hasParking ? "🅿️ 駐車場あり" : "🚫 駐車場なし"}
                  </Typography>
                </div>
              )}
              {event.rainOrShine !== undefined && (
                <div className={styles.infoTag}>
                  <Typography size="sm">
                    {event.rainOrShine ? "☔ 雨天決行" : "☀️ 雨天中止"}
                  </Typography>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
