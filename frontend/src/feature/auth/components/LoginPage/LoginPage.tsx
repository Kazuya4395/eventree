"use client";

import { Button } from "@/components/Button";
import { Typography } from "@/components/Typography";
import { FaInstagram } from "react-icons/fa";
import styles from "./style.module.scss";
import type { LegacyReactFC } from "@/types/react";

export const LoginPage: LegacyReactFC = () => {
  const handleInstagramLogin = () => {
    // Instagram OAuth URLを構築
    const clientId = process.env.NEXT_PUBLIC_INSTAGRAM_CLIENT_ID;
    const redirectUri = encodeURIComponent(
      `${window.location.origin}/auth/callback`
    );
    const scope = "user_profile,user_media";

    const instagramAuthUrl = `https://api.instagram.com/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}&response_type=code`;

    window.location.href = instagramAuthUrl;
  };

  return (
    <div className={styles.container}>
      <div className={styles.loginCard}>
        <div className={styles.header}>
          <Typography tag="h1" size="xxl" className={styles.title}>
            ログイン
          </Typography>
          <Typography tag="p" size="md" className={styles.subtitle}>
            Instagramアカウントでログインしてください
          </Typography>
        </div>

        <div className={styles.loginSection}>
          <Button
            onClick={handleInstagramLogin}
            size="lg"
            wide
            color="instagram"
            prefix={<FaInstagram />}
            className={styles.instagramButton}
          >
            Instagramでログイン
          </Button>
        </div>

        <div className={styles.footer}>
          <Typography tag="span" size="sm" className={styles.footerText}>
            アカウントをお持ちでない場合は
          </Typography>
          <a href="/auth/signup" className={styles.signupLink}>
            <Typography tag="span" size="sm" className={styles.linkText}>
              新規登録
            </Typography>
          </a>
        </div>
      </div>
    </div>
  );
};
