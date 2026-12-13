import type { NextConfig } from "next";

// 모든 응답에 붙이는 보안 헤더. 스크립트를 막는 CSP(script-src)는 Next.js 인라인 스크립트에 nonce 가 필요해 아직 두지 않는다
const SECURITY_HEADERS = [
  // 다른 사이트가 우리 페이지를 iframe 으로 띄우지 못하게 한다(클릭재킹 방지)
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "X-Frame-Options", value: "DENY" },
  // 브라우저가 파일 형식을 추측해 스크립트로 실행하지 않게 한다
  { key: "X-Content-Type-Options", value: "nosniff" },
  // 다른 사이트로 이동할 때 주소의 경로·쿼리는 보내지 않는다
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // 쓰지 않는 브라우저 기능은 막는다
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  // HTTPS 로만 접속하게 한다(2년)
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  headers: async () => [{ source: "/:path*", headers: SECURITY_HEADERS }],
};

export default nextConfig;
