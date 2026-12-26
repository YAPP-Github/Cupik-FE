"use client";

import { captureException } from "@sentry/nextjs";
import { useEffect } from "react";

/**
 * Next.js 에러 화면(error.tsx, global-error.tsx)이 받은 에러를 Sentry 로 보낸다.
 * 직접 만든 에러 화면이 받은 에러는 Next.js 가 window.onerror 로 올리지 않아, 부르지 않으면 Sentry 로 가지 않는다.
 */
export function useErrorReport(error: Error): void {
  useEffect(() => {
    captureException(error);
  }, [error]);
}
