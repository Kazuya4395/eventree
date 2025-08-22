"use client";
import { useState } from "react";
import { Typography } from "@/components/Typography";
import { Button } from "@/components/Button";
import { Select } from "@/components/Select";
import { Input } from "@/components/Input";
import { eventCategories, type EventFormData } from "../../schemas/eventSchema";
import styles from "./style.module.scss";
import {
  MdAdd,
  MdEdit,
  MdDelete,
  MdSearch,
  MdFilterList,
} from "react-icons/md";

// モックデータ（実際の実装では API から取得）
const mockEvents: (EventFormData & { id: string; createdAt: Date })[] = [
  {
    id: "1",
    eventName: "春の音楽フェスティバル",
    description:
      "桜の季節に開催される音楽イベントです。様々なアーティストが出演予定。",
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
    description: "最新のテクノロジートレンドについて学べるカンファレンスです。",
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
    description: "現代アーティストの作品を展示する展示会です。",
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
];

export const EventListPage = () => {
  const [events] = useState(mockEvents);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");

  // フィルタリングとソート
  const filteredAndSortedEvents = events
    .filter((event) => {
      const matchesSearch =
        event.eventName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase());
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
        case "createdAt":
        default:
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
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

  return (
    <div className={styles.container}>
      {/* ヘッダー */}
      <div className={styles.header}>
        <div className={styles.titleSection}>
          <Typography tag="h1" size="xl" color="gray900">
            イベント一覧
          </Typography>
          <Typography size="sm" color="gray600">
            {filteredAndSortedEvents.length}件のイベント
          </Typography>
        </div>
        <Button
          size="md"
          color="primary100"
          prefix={<MdAdd size={20} />}
          onClick={() => (window.location.href = "/dashboard/events/create")}
        >
          新規作成
        </Button>
      </div>

      {/* フィルター・検索エリア */}
      <div className={styles.filterSection}>
        <div className={styles.searchBox}>
          <Input
            type="text"
            placeholder="イベント名や概要で検索..."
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
            <option value="createdAt">作成日時順</option>
            <option value="startDate">開始日時順</option>
            <option value="eventName">イベント名順</option>
          </Select>
        </div>
      </div>

      {/* イベント一覧テーブル */}
      <div className={styles.tableContainer}>
        {filteredAndSortedEvents.length === 0 ? (
          <div className={styles.emptyState}>
            <Typography size="lg" color="gray500">
              条件に一致するイベントが見つかりません
            </Typography>
            <Typography size="sm" color="gray400">
              検索条件を変更するか、新しいイベントを作成してください
            </Typography>
          </div>
        ) : (
          <table className={styles.eventTable}>
            <thead>
              <tr>
                <th>イベント名</th>
                <th>カテゴリー</th>
                <th>開催地</th>
                <th>開始日時</th>
                <th>終了日時</th>
                <th>オプション</th>
                <th>アクション</th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedEvents.map((event) => (
                <tr key={event.id} className={styles.tableRow}>
                  <td className={styles.eventNameCell}>
                    <Typography
                      size="sm"
                      color="gray900"
                      className={styles.eventName}
                    >
                      {event.eventName}
                    </Typography>
                    <Typography
                      size="xs"
                      color="gray600"
                      className={styles.eventDescription}
                    >
                      {event.description}
                    </Typography>
                  </td>
                  <td>
                    {event.category && (
                      <span className={styles.categoryBadge}>
                        {getCategoryLabel(event.category)}
                      </span>
                    )}
                  </td>
                  <td>
                    <Typography size="sm" color="gray700">
                      {event.venue}
                    </Typography>
                  </td>
                  <td>
                    <Typography size="sm" color="gray700">
                      {formatDate(event.startDate)}
                    </Typography>
                  </td>
                  <td>
                    <Typography size="sm" color="gray700">
                      {formatDate(event.endDate)}
                    </Typography>
                  </td>
                  <td>
                    <div className={styles.optionFlags}>
                      {event.hasParking && (
                        <span className={styles.flag}>駐車場</span>
                      )}
                      {event.rainOrShine && (
                        <span className={styles.flag}>雨天決行</span>
                      )}
                      {event.isPrivate && (
                        <span className={styles.flag}>非公開</span>
                      )}
                    </div>
                  </td>
                  <td>
                    <div className={styles.actionButtons}>
                      <Button
                        size="xs"
                        color="gray100"
                        prefix={<MdEdit size={14} />}
                        onClick={() =>
                          (window.location.href = `/dashboard/events/${event.id}/edit`)
                        }
                      >
                        編集
                      </Button>
                      <Button
                        size="xs"
                        color="danger100"
                        prefix={<MdDelete size={14} />}
                        onClick={() => {
                          if (confirm("このイベントを削除しますか？")) {
                            // 削除処理（実装時にAPIコールを追加）
                            console.log("Delete event:", event.id);
                          }
                        }}
                      >
                        削除
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
