import { PublicPageLayout } from "@/feature/shared/components/PublicPageLayout";
import { PublicEventListPage } from "@/feature/event/components/PublicEventListPage";

export default function EventsPage() {
  return (
    <PublicPageLayout>
      <PublicEventListPage />
    </PublicPageLayout>
  );
}
