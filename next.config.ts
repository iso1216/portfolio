import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // GitHub Pages (プロジェクトサイト) 向けの静的書き出し設定
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/portfolio',
  assetPrefix: '/portfolio/',
  trailingSlash: true,
};

export default nextConfig;
