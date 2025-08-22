"use client";

import { Button } from "@/components/Button";
import { Typography } from "@/components/Typography";
import { FaInstagram } from "react-icons/fa";
import styles from "./style.module.scss";
import type { LegacyReactFC } from "@/types/react";

export const SignupPage: LegacyReactFC = () => {
  const handleInstagramSignup = () => {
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
      <div className={styles.signupCard}>
        <div className={styles.header}>
          <Typography tag="h1" size="xxl" className={styles.title}>
            新規登録
          </Typography>
          <Typography tag="p" size="md" className={styles.subtitle}>
            Instagramアカウントで新規登録してください
          </Typography>
        </div>

        <div className={styles.signupSection}>
          <Button
            onClick={handleInstagramSignup}
            size="lg"
            wide
            color="instagram"
            prefix={<FaInstagram />}
            className={styles.instagramButton}
          >
            Instagramで新規登録
          </Button>
        </div>

        <div className={styles.terms}>
          <Typography tag="p" size="xs" className={styles.termsText}>
            新規登録することで、
            <a href="/terms" className={styles.termsLink}>
              利用規約
            </a>
            および
            <a href="/privacy" className={styles.termsLink}>
              プライバシーポリシー
            </a>
            に同意したものとみなします。
          </Typography>
        </div>

        <div className={styles.footer}>
          <Typography tag="span" size="sm" className={styles.footerText}>
            すでにアカウントをお持ちの場合は
          </Typography>
          <a href="/auth/login" className={styles.loginLink}>
            <Typography tag="span" size="sm" className={styles.linkText}>
              ログイン
            </Typography>
          </a>
        </div>
      </div>
    </div>
  );
};
