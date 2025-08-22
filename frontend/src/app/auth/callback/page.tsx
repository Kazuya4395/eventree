"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Typography } from "@/components/Typography";
import { PublicPageLayout } from "@/feature/shared/components/PublicPageLayout";
import styles from "./style.module.scss";

export default function AuthCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading"
  );
  const [message, setMessage] = useState("認証処理中...");

  useEffect(() => {
    const handleCallback = async () => {
      const code = searchParams.get("code");
      const error = searchParams.get("error");

      if (error) {
        setStatus("error");
        setMessage("認証がキャンセルされました。");
        setTimeout(() => {
          router.push("/auth/login");
        }, 3000);
        return;
      }

      if (!code) {
        setStatus("error");
        setMessage("認証コードが見つかりません。");
        setTimeout(() => {
          router.push("/auth/login");
        }, 3000);
        return;
      }

      try {
        // Instagram認証コードをバックエンドに送信
        const response = await fetch("/api/auth/instagram", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ code }),
        });

        if (response.ok) {
          const data = await response.json();
          setStatus("success");
          setMessage("認証が完了しました。ダッシュボードに移動します...");

          // トークンをローカルストレージに保存（実際のプロジェクトではより安全な方法を使用）
          localStorage.setItem("accessToken", data.accessToken);

          setTimeout(() => {
            router.push("/dashboard");
          }, 2000);
        } else {
          throw new Error("認証に失敗しました");
        }
      } catch (error) {
        console.error("Auth error:", error);
        setStatus("error");
        setMessage("認証処理中にエラーが発生しました。");
        setTimeout(() => {
          router.push("/auth/login");
        }, 3000);
      }
    };

    handleCallback();
  }, [searchParams, router]);

  return (
    <PublicPageLayout>
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.spinner}>
            {status === "loading" && <div className={styles.loadingSpinner} />}
            {status === "success" && (
              <div className={styles.successIcon}>✓</div>
            )}
            {status === "error" && <div className={styles.errorIcon}>✗</div>}
          </div>
          <Typography tag="h1" size="xl" className={styles.title}>
            {status === "loading" && "認証処理中"}
            {status === "success" && "認証完了"}
            {status === "error" && "認証エラー"}
          </Typography>
          <Typography tag="p" size="md" className={styles.message}>
            {message}
          </Typography>
        </div>
      </div>
    </PublicPageLayout>
  );
}
