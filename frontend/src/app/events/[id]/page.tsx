import { PublicPageLayout } from "@/feature/shared/components/PublicPageLayout";
import { EventDetailPage } from "@/feature/event/components/EventDetailPage";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

interface EventDetailPageProps {
  params: {
    id: string;
  };
}

// モックデータ（実際の実装では API から取得）
const mockEvent = {
  id: "1",
  eventName: "春の音楽フェスティバル 2024",
  description: `東京都心で開催される春の音楽フェスティバルです。
国内外のアーティストが多数出演し、様々なジャンルの音楽をお楽しみいただけます。

会場では飲食ブースも多数出店予定です。
家族連れでもお楽しみいただける内容となっております。

※雨天の場合は屋内会場に変更となります。
※駐車場には限りがございますので、公共交通機関のご利用をお勧めします。`,
  venue: "東京国際フォーラム ホールA",
  startDate: new Date("2024-04-15T10:00:00"),
  endDate: new Date("2024-04-15T18:00:00"),
  organizer: "音楽フェス実行委員会",
  category: "music",
  thumbnail:
    "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop",
  hasParking: true,
  rainOrShine: false,
  participantCount: 500,
  participationFee: 3500,
  isPrivate: false,
  slug: "spring-music-festival-2024",
  hideAds: false,
};

export async function generateMetadata({
  params,
}: EventDetailPageProps): Promise<Metadata> {
  // 実際の実装では API からイベント情報を取得
  const event = mockEvent;

  if (!event) {
    return {
      title: "イベントが見つかりません",
    };
  }

  return {
    title: `${event.eventName} | Eventree`,
    description: event.description.slice(0, 160),
    openGraph: {
      title: event.eventName,
      description: event.description.slice(0, 160),
      images: event.thumbnail ? [event.thumbnail] : [],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: event.eventName,
      description: event.description.slice(0, 160),
      images: event.thumbnail ? [event.thumbnail] : [],
    },
  };
}

export default function EventDetailPageRoute({ params }: EventDetailPageProps) {
  // 実際の実装では API からイベント情報を取得
  // const event = await getEventById(params.id);
  const event = mockEvent;

  if (!event) {
    notFound();
  }

  return (
    <PublicPageLayout>
      <EventDetailPage event={event} />
    </PublicPageLayout>
  );
}
