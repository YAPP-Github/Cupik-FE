import { captureRequestError } from "@sentry/nextjs";

export async function register(): Promise<void> {
  // Edge 런타임을 쓰는 라우트가 없어 Node.js 서버만 켠다
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("./sentry.server.config");
  }
}

export const onRequestError = captureRequestError;
