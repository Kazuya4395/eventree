/* eslint-disable no-console */
'use client';
import { usePathname } from 'next/navigation';
import React, { useEffect } from 'react';
import styles from './style.module.scss';
import type { HtmlProps } from '@/types/html';

const PUBLISHER_ID = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID;

type Props = {
  slot: string;
} & HtmlProps<'ins'>;

export const GoogleAdSenseItem: React.FC<Props> = (props) => {
  const { slot, style, ...rest } = props;
  const pathname = usePathname();

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_APP_ENV !== 'production') return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      console.error(err);
    }
  }, [pathname]);

  if (process.env.NEXT_PUBLIC_APP_ENV !== 'production') return null;

  return (
    <div className={styles.wrapper}>
      <ins
        {...rest}
        data-ad-client={`ca-pub-${PUBLISHER_ID}`}
        data-ad-slot={slot}
        style={{ display: 'block', width: '100%', ...style }}
        className="adsbygoogle"
      />
    </div>
  );
};
