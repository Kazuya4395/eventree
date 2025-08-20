import "@/styles/global.scss";
import "@/styles/external";
import { GoogleTagManager } from "@next/third-parties/google";
import { headers } from "next/headers";
import { ToastContainer } from "react-toastify";
import { defaultMetadata } from "./metadata";
import type { Viewport } from "next";
import type { PropsWithChildren } from "react";
import { GoogleAdSense } from "@/components/GoogleAdSense";
import { notoSansJP } from "@/fonts";
import { HydrateAtoms, JotaiProvider } from "@/providers/JotaiProvider";
import { QueryClientProvider } from "@/providers/QueryClientProvider";
import { ScanProvider } from "@/providers/ScanProvider";

export const fetchCache = "default-no-store";
export const dynamic = "force-dynamic";
export const revalidate = 3600;
export const metadata = defaultMetadata;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default async function RootLayout({ children }: PropsWithChildren) {
  const header = await headers();
  const userAgent = header.get("user-agent");
  return (
    <html lang="ja" className={notoSansJP.variable}>
      <body>
        <ScanProvider />
        <ToastContainer theme="colored" hideProgressBar />
        <JotaiProvider>
          <HydrateAtoms userAgent={userAgent} />
          <QueryClientProvider>{children}</QueryClientProvider>
        </JotaiProvider>
      </body>
      <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_CONTAINER_ID} />
      <GoogleAdSense />
    </html>
  );
}
