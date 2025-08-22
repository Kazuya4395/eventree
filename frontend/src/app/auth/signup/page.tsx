import { SignupPage } from "@/feature/auth/components/SignupPage";
import { PublicPageLayout } from "@/feature/shared/components/PublicPageLayout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "新規登録 | Eventree",
  description: "Instagramアカウントで新規登録してください",
};

export default function Signup() {
  return (
    <PublicPageLayout>
      <SignupPage />
    </PublicPageLayout>
  );
}
