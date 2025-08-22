import { PublicPageLayout } from "@/feature/shared/components/PublicPageLayout";
import { Typography } from "@/components/Typography";
import styles from "./style.module.scss";
import type { LegacyReactFC } from "@/types/react";

export const PrivacyPolicyPage: LegacyReactFC = () => {
  return (
    <PublicPageLayout>
      <div className={styles.container}>
        <div className={styles.content}>
          <Typography
            tag="h1"
            size="xxl"
            fontWeight="bold"
            className={styles.title}
          >
            プライバシーポリシー
          </Typography>

          <Typography tag="p" className={styles.lastUpdated}>
            最終更新日：2024年1月1日
          </Typography>

          <section className={styles.section}>
            <Typography
              tag="h2"
              size="xl"
              fontWeight="bold"
              className={styles.sectionTitle}
            >
              1. 個人情報の収集について
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              当サービス「Eventree」（以下「本サービス」）では、ユーザーの皆様により良いサービスを提供するため、以下の個人情報を収集させていただく場合があります。
            </Typography>
            <ul className={styles.list}>
              <li>
                <Typography tag="span">
                  氏名、メールアドレス、電話番号等の連絡先情報
                </Typography>
              </li>
              <li>
                <Typography tag="span">
                  イベント参加履歴、作成したイベント情報
                </Typography>
              </li>
              <li>
                <Typography tag="span">
                  サービス利用時のアクセスログ、IPアドレス
                </Typography>
              </li>
              <li>
                <Typography tag="span">
                  その他、サービス提供に必要な情報
                </Typography>
              </li>
            </ul>
          </section>

          <section className={styles.section}>
            <Typography
              tag="h2"
              size="xl"
              fontWeight="bold"
              className={styles.sectionTitle}
            >
              2. 個人情報の利用目的
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              収集した個人情報は、以下の目的で利用いたします。
            </Typography>
            <ul className={styles.list}>
              <li>
                <Typography tag="span">本サービスの提供・運営</Typography>
              </li>
              <li>
                <Typography tag="span">
                  ユーザーサポート・お問い合わせ対応
                </Typography>
              </li>
              <li>
                <Typography tag="span">
                  サービス改善・新機能開発のための分析
                </Typography>
              </li>
              <li>
                <Typography tag="span">重要なお知らせの配信</Typography>
              </li>
              <li>
                <Typography tag="span">利用規約違反の対応</Typography>
              </li>
            </ul>
          </section>

          <section className={styles.section}>
            <Typography
              tag="h2"
              size="xl"
              fontWeight="bold"
              className={styles.sectionTitle}
            >
              3. 個人情報の第三者提供
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              当社は、以下の場合を除き、ユーザーの同意なく個人情報を第三者に提供することはありません。
            </Typography>
            <ul className={styles.list}>
              <li>
                <Typography tag="span">法令に基づく場合</Typography>
              </li>
              <li>
                <Typography tag="span">
                  人の生命、身体または財産の保護のために必要がある場合
                </Typography>
              </li>
              <li>
                <Typography tag="span">
                  公衆衛生の向上または児童の健全な育成の推進のために特に必要がある場合
                </Typography>
              </li>
              <li>
                <Typography tag="span">
                  国の機関もしくは地方公共団体またはその委託を受けた者が法令の定める事務を遂行することに対して協力する必要がある場合
                </Typography>
              </li>
            </ul>
          </section>

          <section className={styles.section}>
            <Typography
              tag="h2"
              size="xl"
              fontWeight="bold"
              className={styles.sectionTitle}
            >
              4. 個人情報の管理
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              当社は、個人情報の正確性を保ち、これを安全に管理いたします。個人情報への不正アクセス・紛失・破損・改ざん・漏洩などを防止するため、セキュリティシステムの維持・管理体制の整備・社員教育の徹底等の必要な措置を講じ、安全対策を実施し個人情報の厳重な管理を行ないます。
            </Typography>
          </section>

          <section className={styles.section}>
            <Typography
              tag="h2"
              size="xl"
              fontWeight="bold"
              className={styles.sectionTitle}
            >
              5. 個人情報の開示・訂正・削除
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              ユーザーご本人が個人情報の照会・修正・削除などをご希望される場合には、ご本人であることを確認の上、対応させていただきます。
            </Typography>
          </section>

          <section className={styles.section}>
            <Typography
              tag="h2"
              size="xl"
              fontWeight="bold"
              className={styles.sectionTitle}
            >
              6. Cookieの使用について
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              本サービスでは、ユーザーの利便性向上のためCookieを使用する場合があります。Cookieの使用を希望されない場合は、ブラウザの設定でCookieを無効にすることができます。
            </Typography>
          </section>

          <section className={styles.section}>
            <Typography
              tag="h2"
              size="xl"
              fontWeight="bold"
              className={styles.sectionTitle}
            >
              7. プライバシーポリシーの変更
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              本ポリシーの内容は、法令その他本ポリシーに別段の定めのある事項を除いて、ユーザーに通知することなく、変更することができるものとします。変更後のプライバシーポリシーは、本ウェブサイトに掲載したときから効力を生じるものとします。
            </Typography>
          </section>

          <section className={styles.section}>
            <Typography
              tag="h2"
              size="xl"
              fontWeight="bold"
              className={styles.sectionTitle}
            >
              8. お問い合わせ
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              本ポリシーに関するお問い合わせは、下記の連絡先までお願いいたします。
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              サービス名：Eventree
              <br />
              お問い合わせ先：support@eventree.com
            </Typography>
          </section>
        </div>
      </div>
    </PublicPageLayout>
  );
};
