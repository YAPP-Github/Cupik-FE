import type { EventHint } from "@sentry/nextjs";

/**
 * 서버가 이미 Sentry 로 보낸 에러인지 판별한다.
 * Next.js 는 서버에서 난 에러를 브라우저로 넘길 때 내용을 가리고 `digest` 를 붙인다.
 * 원본은 서버의 onRequestError 가 보냈으므로 브라우저가 또 보내면 같은 에러가 두 번 쌓인다.
 */
export function isServerReportedError(error: EventHint["originalException"]): boolean {
  return error instanceof Error && "digest" in error && typeof error.digest === "string";
}
