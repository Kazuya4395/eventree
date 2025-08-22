import { DashboardLayout } from "@/feature/shared/components/DashboardLayout";
import { DashboardTopPage } from "@/feature/dashboard/components/DashboardTopPage";

export default function DashboardPage() {
  return (
    <DashboardLayout currentPath="/dashboard">
      <DashboardTopPage />
    </DashboardLayout>
  );
}
