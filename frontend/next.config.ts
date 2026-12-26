import type { NextConfig } from 'next';

// 서버 없이 HTML 파일만 내보낸다. 서버가 필요한 기능(API, 쿠키, 미들웨어)을 추가하면 빌드가 실패한다.
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
};

export default nextConfig;
