import type { Metadata } from 'next/types';

export const defaultMetadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    template: '%s | holoTune',
    default:
      'ホロライブの歌ってみた（カバー）・オリジナル曲（オリ曲）まとめサイト | holoTune',
  },
  description:
    'holoTuneは、ホロライブ所属のVTuberが投稿した歌ってみた（カバー）、オリジナル曲（オリ曲）、歌枠など音楽に関連する動画をまとめて掲載しています。音楽動画を視聴/検索する際にご活用ください。',
  openGraph: {
    title: {
      template: '%s | holoTune',
      default: 'ホロライブの歌ってみた・オリジナル曲まとめサイト | holoTune',
    },
    type: 'website',
    locale: 'ja_JP',
    siteName: 'holoTune',
    images: [
      {
        url: '/static/images/default_ogp.jpg',
        alt: 'holoTune',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: {
    icon: {
      type: 'image/png',
      url: '/static/images/favicon/apple-touch-icon-57x57.png',
      sizes: '57x57',
    },
    apple: {
      type: 'image/png',
      url: '/static/images/favicon/apple-touch-icon-180x180.png',
      sizes: '180x180',
    },
  },
};
