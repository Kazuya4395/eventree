'use client';
import { useRouter } from 'next/navigation';
import styles from './style.module.scss';
import { Button } from '@/components/Button';
import { Typography } from '@/components/Typography';
import { PublicPageLayout } from '@/feature/shared/components/PublicPageLayout';

const Page = () => {
  const { replace } = useRouter();
  return (
    <PublicPageLayout>
      <article className={styles.not_found}>
        <Typography color="white100" tag="h1" size="xxl">
          Not Found
        </Typography>
        <Typography color="white100" className={styles._text}>
          申し訳ございませんが、お探しのページが見つかりませんでした。
          <br />
          お探しのページは削除されたか、URLが変更された可能性がございます。
        </Typography>
        <Button className={styles._button} onClick={() => replace('/')}>
          <Typography color="white100">トップに戻る</Typography>
        </Button>
      </article>
    </PublicPageLayout>
  );
};

export default Page;
