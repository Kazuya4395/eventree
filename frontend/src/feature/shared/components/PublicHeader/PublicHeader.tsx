"use client";

import Link from "next/link";
import { Typography } from "@/components/Typography";
import { Button } from "@/components/Button";
import styles from "./style.module.scss";

export function PublicHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <Typography tag="h1" size="lg" className={styles.logoText}>
            EventTree
          </Typography>
        </Link>

        <nav className={styles.nav}>
          <div className={styles.authButtons}>
            <Link href="/auth/login">
              <Button color="gray200" size="sm">
                ログイン
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button color="primary600" size="sm">
                新規登録
              </Button>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
