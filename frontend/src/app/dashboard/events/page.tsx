import { DashboardLayout } from "@/feature/shared/components/DashboardLayout";
import { EventListPage } from "@/feature/event/components/EventListPage";

export default function EventsPage() {
  return (
    <DashboardLayout currentPath="/dashboard/events">
      <EventListPage />
    </DashboardLayout>
  );
}
