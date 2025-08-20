"use client";
import * as Sentry from "@sentry/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import styles from "./style.module.scss";
import { Button } from "@/components/Button";
import { Typography } from "@/components/Typography";
import { PublicPageLayout } from "@/feature/shared/components/PublicPageLayout";

const Page = ({ error }: { error: Error & { digest?: string } }) => {
  const { replace } = useRouter();

  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <PublicPageLayout>
      <article className={styles.error}>
        <Typography color="white100" tag="h1" size="xxl">
          Error
        </Typography>
        <Typography color="white100" className={styles._text}>
          予期せぬエラーが発生したため、ページにアクセスできませんでした。
          <br />
          しばらくお待ちいただいてから再度アクセスいただくか、解決しない場合は恐れ入りますがお問い合わせください。
        </Typography>
        <Button className={styles._button} onClick={() => replace("/")}>
          <Typography color="white100">トップに戻る</Typography>
        </Button>
      </article>
    </PublicPageLayout>
  );
};

export default Page;
