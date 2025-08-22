import Link from "next/link";
import { Typography } from "@/components/Typography";
import styles from "./style.module.scss";

export function PublicFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.brand}>
            <Typography tag="h3" size="md" className={styles.brandText}>
              EventTree
            </Typography>
            <Typography tag="p" size="sm" className={styles.description}>
              イベント管理をもっとシンプルに
            </Typography>
          </div>

          <div className={styles.links}>
            <div className={styles.linkGroup}>
              <Typography tag="h4" size="sm" className={styles.linkTitle}>
                サービス
              </Typography>
              <ul className={styles.linkList}>
                <li>
                  <Link href="/features" className={styles.link}>
                    <Typography tag="span" size="sm">
                      機能紹介
                    </Typography>
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className={styles.link}>
                    <Typography tag="span" size="sm">
                      料金プラン
                    </Typography>
                  </Link>
                </li>
              </ul>
            </div>

            <div className={styles.linkGroup}>
              <Typography tag="h4" size="sm" className={styles.linkTitle}>
                サポート
              </Typography>
              <ul className={styles.linkList}>
                <li>
                  <Link href="/help" className={styles.link}>
                    <Typography tag="span" size="sm">
                      ヘルプ
                    </Typography>
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className={styles.link}>
                    <Typography tag="span" size="sm">
                      お問い合わせ
                    </Typography>
                  </Link>
                </li>
              </ul>
            </div>

            <div className={styles.linkGroup}>
              <Typography tag="h4" size="sm" className={styles.linkTitle}>
                法的情報
              </Typography>
              <ul className={styles.linkList}>
                <li>
                  <Link href="/terms" className={styles.link}>
                    <Typography tag="span" size="sm">
                      利用規約
                    </Typography>
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className={styles.link}>
                    <Typography tag="span" size="sm">
                      プライバシーポリシー
                    </Typography>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <Typography tag="p" size="xs" className={styles.copyright}>
            © 2024 EventTree. All rights reserved.
          </Typography>
        </div>
      </div>
    </footer>
  );
}
