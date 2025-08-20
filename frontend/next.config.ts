import { join } from "path";
import bundleAnalyzer from "@next/bundle-analyzer";
import type { NextConfig } from "next";

// 環境変数の設定
const isAnalyze = process.env.ANALYZE === "true";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "standalone",
  sassOptions: {
    includePaths: [join(__dirname, "src/styles")],
    additionalData: `@use "src/styles/variables.scss" as *;`,
  },
  images: {},
  async rewrites() {
    return [];
  },
  async redirects() {
    return [];
  },
};

const withBundleAnalyzer = bundleAnalyzer({ enabled: isAnalyze });

export default withBundleAnalyzer(nextConfig);
