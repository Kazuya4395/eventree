import { LoginPage } from "@/feature/auth/components/LoginPage";
import { PublicPageLayout } from "@/feature/shared/components/PublicPageLayout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ログイン | Eventree",
  description: "Instagramアカウントでログインしてください",
};

export default function Login() {
  return (
    <PublicPageLayout>
      <LoginPage />
    </PublicPageLayout>
  );
}
