import { DashboardLayout } from "@/feature/shared/components/DashboardLayout";
import { EventEditPage } from "@/feature/event/components/EventEditPage";
import { EventFormData } from "@/feature/event/schemas/eventSchema";

// モックデータ - 実際の実装では、APIからデータを取得する
const getMockEventData = (id: string): EventFormData => {
  return {
    venue: "東京国際フォーラム",
    startDate: new Date("2024-12-25T10:00:00"),
    endDate: new Date("2024-12-25T18:00:00"),
    eventName: "年末イベント 2024",
    category: "music",
    thumbnail: "https://example.com/thumbnail.jpg",
    description:
      "年末を盛り上げる素晴らしいイベントです。音楽とエンターテイメントをお楽しみください。",
    organizer: "イベント企画株式会社",
    hasParking: true,
    rainOrShine: true,
    participantCount: 500,
    participationFee: 3000,
    isPrivate: false,
    slug: "year-end-event-2024",
    hideAds: false,
  };
};

interface EventEditPageProps {
  params: {
    id: string;
  };
}

export default function EventEdit({ params }: EventEditPageProps) {
  // 実際の実装では、params.idを使用してAPIからイベントデータを取得
  const eventData = getMockEventData(params.id);

  return (
    <DashboardLayout>
      <EventEditPage initialData={eventData} eventId={params.id} />
    </DashboardLayout>
  );
}
