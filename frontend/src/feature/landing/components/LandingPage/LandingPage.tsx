import Link from "next/link";
import { Button } from "@/components/Button";
import { Typography } from "@/components/Typography";
import styles from "./style.module.scss";
import type { LegacyReactFC } from "@/types/react";

export const LandingPage: LegacyReactFC = () => {
  return (
    <div className={styles.container}>
      {/* ヒーローセクション */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <Typography
            tag="h1"
            size="xxl"
            fontWeight="bold"
            color="white100"
            className={styles.heroTitle}
          >
            画像1枚で
            <br />
            最短1分でイベントページ公開
          </Typography>
          <Typography
            tag="p"
            size="lg"
            color="white100"
            className={styles.heroSubtitle}
          >
            インスタグラムアカウントで簡単登録
            <br />
            シンプルな構成で誰でも使いやすい
          </Typography>
          <div className={styles.heroButtons}>
            <Link href="/auth/signup">
              <Button size="xl" color="white100" rounded wide>
                Instagramで始める
              </Button>
            </Link>
            <Link href="/events">
              <Button size="xl" color="base300" rounded wide>
                サンプルを見る
              </Button>
            </Link>
          </div>
        </div>
        <div className={styles.heroImage}>
          <div className={styles.eventIllustration}>📸</div>
        </div>
      </section>

      {/* 特徴セクション */}
      <section className={styles.features}>
        <div className={styles.sectionContainer}>
          <Typography
            tag="h2"
            size="xl"
            fontWeight="bold"
            color="black100"
            className={styles.sectionTitle}
          >
            3つの特徴
          </Typography>
          <div className={styles.featureGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>⚡</div>
              <Typography tag="h3" size="lg" fontWeight="bold" color="black100">
                最短1分で公開
              </Typography>
              <Typography tag="p" size="md" color="base100">
                画像をアップロードするだけで、AIが自動でイベント情報を読み取り、美しいページを作成します。
              </Typography>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>💰</div>
              <Typography tag="h3" size="lg" fontWeight="bold" color="black100">
                ページごとの料金
              </Typography>
              <Typography tag="p" size="md" color="base100">
                必要な分だけお支払い。1ページ500円から始められる、分かりやすい料金体系です。
              </Typography>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>📱</div>
              <Typography tag="h3" size="lg" fontWeight="bold" color="black100">
                Instagram連携
              </Typography>
              <Typography tag="p" size="md" color="base100">
                お持ちのInstagramアカウントで簡単登録。面倒な手続きは一切不要です。
              </Typography>
            </div>
          </div>
        </div>
      </section>

      {/* 使い方セクション */}
      <section className={styles.howToUse}>
        <div className={styles.sectionContainer}>
          <Typography
            tag="h2"
            size="xl"
            fontWeight="bold"
            color="black100"
            className={styles.sectionTitle}
          >
            使い方はとても簡単
          </Typography>
          <div className={styles.stepGrid}>
            <div className={styles.stepCard}>
              <div className={styles.stepNumber}>1</div>
              <Typography tag="h3" size="lg" fontWeight="bold" color="black100">
                Instagram連携
              </Typography>
              <Typography tag="p" size="md" color="base100">
                お持ちのInstagramアカウントでワンクリック登録。新しいパスワードは不要です。
              </Typography>
            </div>
            <div className={styles.stepCard}>
              <div className={styles.stepNumber}>2</div>
              <Typography tag="h3" size="lg" fontWeight="bold" color="black100">
                画像をアップロード
              </Typography>
              <Typography tag="p" size="md" color="base100">
                イベントのチラシや告知画像を1枚アップロード。AIが自動で情報を読み取ります。
              </Typography>
            </div>
            <div className={styles.stepCard}>
              <div className={styles.stepNumber}>3</div>
              <Typography tag="h3" size="lg" fontWeight="bold" color="black100">
                1分で公開完了
              </Typography>
              <Typography tag="p" size="md" color="base100">
                自動生成されたページを確認して公開ボタンを押すだけ。すぐに参加者に共有できます。
              </Typography>
            </div>
          </div>
        </div>
      </section>

      {/* イベント例セクション */}
      <section className={styles.eventExamples}>
        <div className={styles.sectionContainer}>
          <Typography
            tag="h2"
            size="xl"
            fontWeight="bold"
            color="black100"
            className={styles.sectionTitle}
          >
            料金体系
          </Typography>
          <div className={styles.exampleGrid}>
            <div className={styles.exampleCard}>
              <Typography
                tag="h3"
                size="lg"
                fontWeight="bold"
                color="primary100"
              >
                基本料金
              </Typography>
              <Typography tag="p" size="sm" color="base100">
                1ページ公開 | 500円
              </Typography>
              <Typography tag="p" size="md" color="black100">
                画像アップロードから自動ページ生成、公開まで。シンプルで分かりやすい料金設定です。
              </Typography>
            </div>
            <div className={styles.exampleCard}>
              <Typography
                tag="h3"
                size="lg"
                fontWeight="bold"
                color="primary100"
              >
                オプション料金
              </Typography>
              <Typography tag="p" size="sm" color="base100">
                広告非表示など
              </Typography>
              <Typography tag="p" size="md" color="black100">
                広告を非表示にしたい場合や、その他のカスタマイズオプションは別途料金となります。
              </Typography>
            </div>
            <div className={styles.exampleCard}>
              <Typography
                tag="h3"
                size="lg"
                fontWeight="bold"
                color="primary100"
              >
                支払い方法
              </Typography>
              <Typography tag="p" size="sm" color="base100">
                各種決済対応
              </Typography>
              <Typography tag="p" size="md" color="black100">
                クレジットカード、デビットカード、Apple Pay、Google
                Pay、銀行振込に対応しています。
              </Typography>
            </div>
          </div>
        </div>
      </section>

      {/* CTAセクション */}
      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <Typography
            tag="h2"
            size="xl"
            fontWeight="bold"
            color="white100"
            className={styles.ctaTitle}
          >
            画像1枚で
            <br />
            今すぐイベントページを作成
          </Typography>
          <Typography
            tag="p"
            size="lg"
            color="white100"
            className={styles.ctaSubtitle}
          >
            Instagramアカウントがあれば、すぐに始められます。
          </Typography>
          <div className={styles.ctaButtons}>
            <Link href="/auth/signup">
              <Button size="xl" color="white100" rounded wide>
                Instagramで始める
              </Button>
            </Link>
            <Link href="/events">
              <Button size="xl" color="base300" rounded wide>
                サンプルを見る
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
