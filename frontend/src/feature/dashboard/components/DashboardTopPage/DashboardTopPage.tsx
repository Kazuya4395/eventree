"use client";
import { Typography } from "@/components/Typography";
import { Button } from "@/components/Button";
import { MdAdd, MdList, MdPayment } from "react-icons/md";
import styles from "./style.module.scss";

export const DashboardTopPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Typography tag="h1" size="xxl" color="primary300" fontWeight="bold">
          ダッシュボード
        </Typography>
      </div>
      <div className={styles.description}>
        <Typography tag="p" size="md" color="primary300">
          EventTreeダッシュボードへようこそ。ここからイベントの管理やお支払いの確認を行うことができます。
        </Typography>
      </div>

      {/* 概要セクション */}
      <div className={styles.section}>
        <Typography
          tag="h2"
          size="lg"
          color="primary300"
          fontWeight="bold"
          className={styles.sectionTitle}
        >
          概要
        </Typography>
        <div className={styles.overviewGrid}>
          <div className={styles.card}>
            <Typography
              tag="h3"
              size="md"
              color="primary300"
              className={styles.cardTitle}
            >
              総イベント数
            </Typography>
            <Typography
              tag="p"
              size="xl"
              color="primary300"
              className={styles.cardValue}
            >
              12
            </Typography>
          </div>

          <div className={styles.card}>
            <Typography
              tag="h3"
              size="md"
              color="primary300"
              className={styles.cardTitle}
            >
              公開中のイベント数
            </Typography>
            <Typography
              tag="p"
              size="xl"
              color="primary300"
              className={styles.cardValue}
            >
              5
            </Typography>
          </div>
        </div>
      </div>

      {/* クイックアクセスセクション */}
      <div className={styles.section}>
        <Typography
          tag="h2"
          size="lg"
          color="primary300"
          fontWeight="bold"
          className={styles.sectionTitle}
        >
          クイックアクセス
        </Typography>
        <div className={styles.quickAccessGrid}>
          <div className={styles.quickAccessCard}>
            <MdAdd size={32} className={styles.quickAccessIcon} />
            <Typography
              tag="h3"
              size="md"
              color="primary300"
              className={styles.quickAccessTitle}
            >
              イベント作成
            </Typography>
            <Button
              size="md"
              color="primary100"
              className={styles.quickAccessButton}
              onClick={() => {
                // TODO: イベント作成ページへのナビゲーション
                window.location.href = "/dashboard/events/create";
              }}
            >
              <Typography color="white100">新規作成</Typography>
            </Button>
          </div>

          <div className={styles.quickAccessCard}>
            <MdList size={32} className={styles.quickAccessIcon} />
            <Typography
              tag="h3"
              size="md"
              color="primary300"
              className={styles.quickAccessTitle}
            >
              イベント一覧
            </Typography>
            <Button
              size="md"
              color="primary100"
              className={styles.quickAccessButton}
              onClick={() => {
                // TODO: イベント一覧ページへのナビゲーション
                window.location.href = "/dashboard/events";
              }}
            >
              <Typography color="white100">一覧を見る</Typography>
            </Button>
          </div>

          <div className={styles.quickAccessCard}>
            <MdPayment size={32} className={styles.quickAccessIcon} />
            <Typography
              tag="h3"
              size="md"
              color="primary300"
              className={styles.quickAccessTitle}
            >
              お支払い
            </Typography>
            <Button
              size="md"
              color="primary100"
              className={styles.quickAccessButton}
              onClick={() => {
                // TODO: 決済情報ページへのナビゲーション
                window.location.href = "/dashboard/payments";
              }}
            >
              <Typography color="white100">確認する</Typography>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
