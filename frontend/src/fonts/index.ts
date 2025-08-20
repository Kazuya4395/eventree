import localFont from 'next/font/local';

export const notoSansJP = localFont({
  src: [
    {
      path: './noto-sans-jp/noto-sans-jp-400.woff2',
      weight: '400',
    },
    {
      path: './noto-sans-jp/noto-sans-jp-500.woff2',
      weight: '500',
    },
    {
      path: './noto-sans-jp/noto-sans-jp-700.woff2',
      weight: '700',
    },
  ],
  display: 'swap',
  variable: '--font-noto-sans-jp',
  preload: false,
});
