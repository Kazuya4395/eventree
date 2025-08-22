import { PublicPageLayout } from "@/feature/shared/components/PublicPageLayout";
import { Typography } from "@/components/Typography";
import styles from "./style.module.scss";
import type { LegacyReactFC } from "@/types/react";

export const TermsOfServicePage: LegacyReactFC = () => {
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
            利用規約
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
              第1条（適用）
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              本規約は、「Eventree」（以下「本サービス」）の利用条件を定めるものです。登録ユーザーの皆さま（以下「ユーザー」）には、本規約に従って、本サービスをご利用いただきます。
            </Typography>
          </section>

          <section className={styles.section}>
            <Typography
              tag="h2"
              size="xl"
              fontWeight="bold"
              className={styles.sectionTitle}
            >
              第2条（利用登録）
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              本サービスにおいては、登録希望者が本規約に同意の上、当社の定める方法によって利用登録を申請し、当社がこれを承認することによって、利用登録が完了するものとします。
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              当社は、利用登録の申請者に以下の事由があると判断した場合、利用登録の申請を承認しないことがあり、その理由については一切の開示義務を負わないものとします。
            </Typography>
            <ul className={styles.list}>
              <li>
                <Typography tag="span">
                  利用登録の申請に際して虚偽の事項を届け出た場合
                </Typography>
              </li>
              <li>
                <Typography tag="span">
                  本規約に違反したことがある者からの申請である場合
                </Typography>
              </li>
              <li>
                <Typography tag="span">
                  その他、当社が利用登録を相当でないと判断した場合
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
              第3条（ユーザーIDおよびパスワードの管理）
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              ユーザーは、自己の責任において、本サービスのユーザーIDおよびパスワードを適切に管理するものとします。
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              ユーザーは、いかなる場合にも、ユーザーIDおよびパスワードを第三者に譲渡または貸与し、もしくは第三者と共用することはできません。当社は、ユーザーIDとパスワードの組み合わせが登録情報と一致してログインされた場合には、そのユーザーIDを登録しているユーザー自身による利用とみなします。
            </Typography>
          </section>

          <section className={styles.section}>
            <Typography
              tag="h2"
              size="xl"
              fontWeight="bold"
              className={styles.sectionTitle}
            >
              第4条（利用料金および支払方法）
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              ユーザーは、本サービスの有料部分の対価として、当社が別途定め、本ウェブサイトに表示する利用料金を、当社が指定する方法により支払うものとします。
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              ユーザーが利用料金の支払を遅滞した場合には、ユーザーは年14.6％の割合による遅延損害金を支払うものとします。
            </Typography>
          </section>

          <section className={styles.section}>
            <Typography
              tag="h2"
              size="xl"
              fontWeight="bold"
              className={styles.sectionTitle}
            >
              第5条（禁止事項）
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              ユーザーは、本サービスの利用にあたり、以下の行為をしてはなりません。
            </Typography>
            <ul className={styles.list}>
              <li>
                <Typography tag="span">
                  法令または公序良俗に違反する行為
                </Typography>
              </li>
              <li>
                <Typography tag="span">犯罪行為に関連する行為</Typography>
              </li>
              <li>
                <Typography tag="span">
                  当社、本サービスの他のユーザー、または第三者のサーバーまたはネットワークの機能を破壊したり、妨害したりする行為
                </Typography>
              </li>
              <li>
                <Typography tag="span">
                  当社のサービスの運営を妨害するおそれのある行為
                </Typography>
              </li>
              <li>
                <Typography tag="span">
                  他のユーザーに関する個人情報等を収集または蓄積する行為
                </Typography>
              </li>
              <li>
                <Typography tag="span">
                  不正アクセスをし、またはこれを試みる行為
                </Typography>
              </li>
              <li>
                <Typography tag="span">他のユーザーに成りすます行為</Typography>
              </li>
              <li>
                <Typography tag="span">
                  当社のサービスに関連して、反社会的勢力に対して直接または間接に利益を供与する行為
                </Typography>
              </li>
              <li>
                <Typography tag="span">
                  その他、当社が不適切と判断する行為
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
              第6条（本サービスの提供の停止等）
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              当社は、以下のいずれかの事由があると判断した場合、ユーザーに事前に通知することなく本サービスの全部または一部の提供を停止または中断することができるものとします。
            </Typography>
            <ul className={styles.list}>
              <li>
                <Typography tag="span">
                  本サービスにかかるコンピュータシステムの保守点検または更新を行う場合
                </Typography>
              </li>
              <li>
                <Typography tag="span">
                  地震、落雷、火災、停電または天災などの不可抗力により、本サービスの提供が困難となった場合
                </Typography>
              </li>
              <li>
                <Typography tag="span">
                  コンピュータまたは通信回線等が事故により停止した場合
                </Typography>
              </li>
              <li>
                <Typography tag="span">
                  その他、当社が本サービスの提供が困難と判断した場合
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
              第7条（著作権）
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              ユーザーは、自ら著作権等の必要な知的財産権を有するか、または必要な権利者の許諾を得た文章、画像や映像等の情報に関してのみ、本サービスを利用し、投稿ないしアップロードすることができるものとします。
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              ユーザーが本サービスを利用して投稿ないしアップロードした文章、画像、映像等の著作権については、当該ユーザーその他既存の権利者に留保されるものとします。ただし、当社は、本サービスを利用して投稿ないしアップロードされた文章、画像、映像等について、本サービスの改良、品質の向上、または不備の是正等ならびに本サービスの周知宣伝等に必要な範囲で利用できるものとし、ユーザーは、この利用に関して、著作者人格権を行使しないものとします。
            </Typography>
          </section>

          <section className={styles.section}>
            <Typography
              tag="h2"
              size="xl"
              fontWeight="bold"
              className={styles.sectionTitle}
            >
              第8条（利用制限および登録抹消）
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              当社は、ユーザーが以下のいずれかに該当する場合には、事前の通知なく、投稿データを削除し、ユーザーに対して本サービスの全部もしくは一部の利用を制限しまたはユーザーとしての登録を抹消することができるものとします。
            </Typography>
            <ul className={styles.list}>
              <li>
                <Typography tag="span">
                  本規約のいずれかの条項に違反した場合
                </Typography>
              </li>
              <li>
                <Typography tag="span">
                  登録事項に虚偽の事実があることが判明した場合
                </Typography>
              </li>
              <li>
                <Typography tag="span">
                  料金等の支払債務の不履行があった場合
                </Typography>
              </li>
              <li>
                <Typography tag="span">
                  当社からの連絡に対し、一定期間返答がない場合
                </Typography>
              </li>
              <li>
                <Typography tag="span">
                  本サービスについて、最終の利用から一定期間利用がない場合
                </Typography>
              </li>
              <li>
                <Typography tag="span">
                  その他、当社が本サービスの利用を適当でないと判断した場合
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
              第9条（退会）
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              ユーザーは、当社の定める退会手続により、本サービスから退会できるものとします。
            </Typography>
          </section>

          <section className={styles.section}>
            <Typography
              tag="h2"
              size="xl"
              fontWeight="bold"
              className={styles.sectionTitle}
            >
              第10条（保証の否認および免責事項）
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              当社は、本サービスに事実上または法律上の瑕疵（安全性、信頼性、正確性、完全性、有効性、特定の目的への適合性、セキュリティなどに関する欠陥、エラーやバグ、権利侵害などを含みます。）がないことを明示的にも黙示的にも保証しておりません。
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              当社は、本サービスに起因してユーザーに生じたあらゆる損害について一切の責任を負いません。ただし、本サービスに関する当社とユーザーとの間の契約（本規約を含みます。）が消費者契約法に定める消費者契約となる場合、この免責規定は適用されません。
            </Typography>
          </section>

          <section className={styles.section}>
            <Typography
              tag="h2"
              size="xl"
              fontWeight="bold"
              className={styles.sectionTitle}
            >
              第11条（サービス内容の変更等）
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              当社は、ユーザーに通知することなく、本サービスの内容を変更しまたは本サービスの提供を中止することができるものとし、これによってユーザーに生じた損害について一切の責任を負いません。
            </Typography>
          </section>

          <section className={styles.section}>
            <Typography
              tag="h2"
              size="xl"
              fontWeight="bold"
              className={styles.sectionTitle}
            >
              第12条（利用規約の変更）
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              当社は、必要と判断した場合には、ユーザーに通知することなくいつでも本規約を変更することができるものとします。なお、本規約の変更後、本サービスの利用を開始した場合には、当該ユーザーは変更後の規約に同意したものとみなします。
            </Typography>
          </section>

          <section className={styles.section}>
            <Typography
              tag="h2"
              size="xl"
              fontWeight="bold"
              className={styles.sectionTitle}
            >
              第13条（個人情報の取扱い）
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              当社は、本サービスの利用によって取得する個人情報については、当社「プライバシーポリシー」に従い適切に取り扱うものとします。
            </Typography>
          </section>

          <section className={styles.section}>
            <Typography
              tag="h2"
              size="xl"
              fontWeight="bold"
              className={styles.sectionTitle}
            >
              第14条（通知または連絡）
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              ユーザーと当社との間の通知または連絡は、当社の定める方法によって行うものとします。当社は、ユーザーから、当社が別途定める方式に従った変更届け出がない限り、現在登録されている連絡先が有効なものとみなして当該連絡先へ通知または連絡を行い、これらは、発信時にユーザーへ到達したものとみなします。
            </Typography>
          </section>

          <section className={styles.section}>
            <Typography
              tag="h2"
              size="xl"
              fontWeight="bold"
              className={styles.sectionTitle}
            >
              第15条（権利義務の譲渡の禁止）
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              ユーザーは、当社の書面による事前の承諾なく、利用契約上の地位または本規約に基づく権利もしくは義務を第三者に譲渡し、または担保に供することはできません。
            </Typography>
          </section>

          <section className={styles.section}>
            <Typography
              tag="h2"
              size="xl"
              fontWeight="bold"
              className={styles.sectionTitle}
            >
              第16条（準拠法・裁判管轄）
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              本規約の解釈にあたっては、日本法を準拠法とします。
            </Typography>
            <Typography tag="p" className={styles.paragraph}>
              本サービスに関して紛争が生じた場合には、当社の本店所在地を管轄する裁判所を専属的合意管轄とします。
            </Typography>
          </section>

          <Typography tag="p" className={styles.endNote}>
            以上
          </Typography>
        </div>
      </div>
    </PublicPageLayout>
  );
};
