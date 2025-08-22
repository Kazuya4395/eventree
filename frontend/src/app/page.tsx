import { PublicPageLayout } from "@/feature/shared/components/PublicPageLayout";
import { LandingPage } from "@/feature/landing/components/LandingPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "画像1枚で最短1分でイベントページ公開 - Eventree",
  description:
    "画像をアップロードするだけで、AIが自動でイベント情報を読み取り、美しいページを作成。Instagramアカウントで簡単登録、ページごとの分かりやすい料金体系で即売会イベントページを簡単に作成できます。",
  keywords:
    "イベントページ作成,AI,画像解析,Instagram連携,即売会,イベント,ページ作成,簡単,1分,料金,500円",
  openGraph: {
    title: "画像1枚で最短1分でイベントページ公開 - Eventree",
    description:
      "画像をアップロードするだけで、AIが自動でイベント情報を読み取り、美しいページを作成。",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <PublicPageLayout>
      <LandingPage />
    </PublicPageLayout>
  );
}
