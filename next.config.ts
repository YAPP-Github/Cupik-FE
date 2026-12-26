import { withSentryConfig } from "@sentry/nextjs/config";
import type { NextConfig } from "next";

import { getDeploymentKind } from "./src/shared/config/get-deployment-kind";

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
  // 브라우저 코드에서는 Vercel 시스템 변수를 읽을 수 없어 빌드 때 값을 박아 넣는다
  env: {
    DEPLOYMENT_KIND: getDeploymentKind({
      targetName: process.env.VERCEL_ENV,
      branchName: process.env.VERCEL_GIT_COMMIT_REF,
    }),
  },
  headers: async () => [{ source: "/:path*", headers: SECURITY_HEADERS }],
};

const sentryAuthToken = process.env.SENTRY_AUTH_TOKEN;

export default withSentryConfig(nextConfig, {
  org: "cupik",
  project: "cupik-fe",
  // 토큰이 없으면(로컬, CI, 포크 PR) 소스맵을 만들지도 올리지도 않고 빌드한다
  ...(sentryAuthToken ? { authToken: sentryAuthToken } : {}),
  // 업로드에 실패해도 브라우저용 소스맵을 배포물에 남기지 않는다
  sourcemaps: { delete: true },
  // 성능 추적을 쓰지 않으므로 추적 코드를 번들에서 뺀다
  bundleSizeOptimizations: { excludeTracing: true },
  buildTimeInstrumentation: false,
  suppressOnRouterTransitionStartWarning: true,
  telemetry: false,
});
