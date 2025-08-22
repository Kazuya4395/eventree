"use client";
import { useState } from "react";
import Link from "next/link";
import { Typography } from "@/components/Typography";
import { Select } from "@/components/Select";
import { Input } from "@/components/Input";
import { eventCategories, type EventFormData } from "../../schemas/eventSchema";
import styles from "./style.module.scss";
import {
  MdSearch,
  MdFilterList,
  MdLocationOn,
  MdCalendarToday,
  MdPeople,
  MdAttachMoney,
  MdLocalParking,
  MdWbSunny,
} from "react-icons/md";

// モックデータ（実際の実装では API から取得）
const mockEvents: (EventFormData & { id: string; createdAt: Date })[] = [
  {
    id: "1",
    eventName: "春の音楽フェスティバル",
    description:
      "桜の季節に開催される音楽イベントです。様々なアーティストが出演予定。地域の皆様と一緒に楽しい時間を過ごしましょう。",
    venue: "東京都渋谷区代々木公園",
    startDate: new Date("2024-04-15T10:00:00"),
    endDate: new Date("2024-04-15T18:00:00"),
    organizer: "音楽イベント実行委員会",
    category: "music",
    participantCount: 500,
    participationFee: 3000,
    hasParking: true,
    rainOrShine: false,
    createdAt: new Date("2024-03-01T09:00:00"),
  },
  {
    id: "2",
    eventName: "テクノロジーカンファレンス 2024",
    description:
      "最新のテクノロジートレンドについて学べるカンファレンスです。業界のエキスパートによる講演やワークショップを開催します。",
    venue: "東京都港区六本木ヒルズ",
    startDate: new Date("2024-05-20T09:00:00"),
    endDate: new Date("2024-05-20T17:00:00"),
    organizer: "Tech Community Japan",
    category: "technology",
    participantCount: 200,
    participationFee: 5000,
    hasParking: false,
    rainOrShine: true,
    createdAt: new Date("2024-03-15T14:30:00"),
  },
  {
    id: "3",
    eventName: "アート展示会",
    description:
      "現代アーティストの作品を展示する展示会です。新進気鋭のアーティストから著名な作家まで、多彩な作品をお楽しみいただけます。",
    venue: "東京都台東区上野美術館",
    startDate: new Date("2024-06-01T10:00:00"),
    endDate: new Date("2024-06-30T18:00:00"),
    organizer: "現代アート協会",
    category: "art",
    participantCount: 1000,
    participationFee: 1500,
    hasParking: true,
    rainOrShine: true,
    createdAt: new Date("2024-04-01T11:00:00"),
  },
  {
    id: "4",
    eventName: "地域スポーツ大会",
    description:
      "地域住民参加型のスポーツイベントです。年齢問わず楽しめる競技を多数用意しています。",
    venue: "東京都世田谷区総合運動場",
    startDate: new Date("2024-07-10T08:00:00"),
    endDate: new Date("2024-07-10T16:00:00"),
    organizer: "世田谷区体育協会",
    category: "sports",
    participantCount: 300,
    participationFee: 0,
    hasParking: true,
    rainOrShine: false,
    createdAt: new Date("2024-05-01T10:00:00"),
  },
  {
    id: "5",
    eventName: "料理教室 - 和食の基本",
    description:
      "プロの料理人から学ぶ和食の基本技術。初心者の方でも安心してご参加いただけます。",
    venue: "東京都新宿区料理学院",
    startDate: new Date("2024-08-05T14:00:00"),
    endDate: new Date("2024-08-05T17:00:00"),
    organizer: "東京料理学院",
    category: "education",
    participantCount: 20,
    participationFee: 4000,
    hasParking: false,
    rainOrShine: true,
    createdAt: new Date("2024-06-01T12:00:00"),
  },
];

export const PublicEventListPage = () => {
  const [events] = useState(mockEvents);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("startDate");

  // フィルタリングとソート
  const filteredAndSortedEvents = events
    .filter((event) => {
      const matchesSearch =
        event.eventName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.venue.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        !selectedCategory || event.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "eventName":
          return a.eventName.localeCompare(b.eventName);
        case "startDate":
          return (
            new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
          );
        case "participationFee":
          return a.participationFee - b.participationFee;
        default:
          return (
            new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
          );
      }
    });

  const getCategoryLabel = (categoryValue: string) => {
    const category = eventCategories.find((cat) => cat.value === categoryValue);
    return category ? category.label : categoryValue;
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("ja-JP", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  const formatDateShort = (date: Date) => {
    return new Intl.DateTimeFormat("ja-JP", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  return (
    <div className={styles.container}>
      {/* ヘッダー */}
      <div className={styles.header}>
        <div className={styles.titleSection}>
          <Typography tag="h1" size="xxl" color="gray900">
            イベント一覧
          </Typography>
          <Typography size="lg" color="gray600">
            開催予定のイベントをご覧いただけます
          </Typography>
        </div>
      </div>

      {/* フィルター・検索エリア */}
      <div className={styles.filterSection}>
        <div className={styles.searchBox}>
          <Input
            type="text"
            placeholder="イベント名、概要、開催地で検索..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            prefix={<MdSearch size={20} />}
          />
        </div>
        <div className={styles.filterControls}>
          <div className={styles.selectWrapper}>
            <MdFilterList size={20} className={styles.selectIcon} />
            <Select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">すべてのカテゴリー</option>
              {eventCategories.map((category) => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </Select>
          </div>
          <Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="startDate">開始日時順</option>
            <option value="eventName">イベント名順</option>
            <option value="participationFee">参加費順</option>
          </Select>
        </div>
      </div>

      {/* 検索結果数 */}
      <div className={styles.resultCount}>
        <Typography size="sm" color="gray600">
          {filteredAndSortedEvents.length}件のイベントが見つかりました
        </Typography>
      </div>

      {/* イベント一覧 */}
      <div className={styles.eventGrid}>
        {filteredAndSortedEvents.length === 0 ? (
          <div className={styles.emptyState}>
            <Typography size="lg" color="gray500">
              条件に一致するイベントが見つかりません
            </Typography>
            <Typography size="sm" color="gray400">
              検索条件を変更してお試しください
            </Typography>
          </div>
        ) : (
          filteredAndSortedEvents.map((event) => (
            <Link
              key={event.id}
              href={`/events/${event.id}`}
              className={styles.eventCard}
            >
              <div className={styles.cardHeader}>
                <div className={styles.categoryBadge}>
                  {getCategoryLabel(event.category)}
                </div>
                <div className={styles.dateInfo}>
                  <MdCalendarToday size={16} />
                  <span>{formatDateShort(event.startDate)}</span>
                </div>
              </div>

              <div className={styles.cardContent}>
                <Typography
                  tag="h3"
                  size="lg"
                  color="gray900"
                  className={styles.eventTitle}
                >
                  {event.eventName}
                </Typography>
                <Typography
                  size="sm"
                  color="gray600"
                  className={styles.eventDescription}
                >
                  {event.description}
                </Typography>
              </div>

              <div className={styles.cardDetails}>
                <div className={styles.detailItem}>
                  <MdLocationOn size={16} />
                  <Typography size="xs" color="gray600">
                    {event.venue}
                  </Typography>
                </div>
                <div className={styles.detailItem}>
                  <MdPeople size={16} />
                  <Typography size="xs" color="gray600">
                    定員 {event.participantCount}名
                  </Typography>
                </div>
                <div className={styles.detailItem}>
                  <MdAttachMoney size={16} />
                  <Typography size="xs" color="gray600">
                    {event.participationFee === 0
                      ? "無料"
                      : `¥${event.participationFee.toLocaleString()}`}
                  </Typography>
                </div>
              </div>

              <div className={styles.cardFooter}>
                <div className={styles.eventOptions}>
                  {event.hasParking && (
                    <div className={styles.optionTag}>
                      <MdLocalParking size={14} />
                      <span>駐車場</span>
                    </div>
                  )}
                  {event.rainOrShine && (
                    <div className={styles.optionTag}>
                      <MdWbSunny size={14} />
                      <span>雨天決行</span>
                    </div>
                  )}
                </div>
                <Typography size="xs" color="gray500">
                  主催: {event.organizer}
                </Typography>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};
