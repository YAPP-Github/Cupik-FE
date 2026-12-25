"use client";

import { captureException } from "@sentry/nextjs";
import { type ReactNode, useEffect } from "react";

interface GlobalErrorPageProps {
  error: Error;
  retry: () => void;
}

/** 루트 레이아웃까지 실패했을 때 문서 전체를 대신한다. globals.css 가 적용되지 않는다 */
export function GlobalErrorPage({ error, retry }: GlobalErrorPageProps): ReactNode {
  // Next.js 는 직접 만든 global-error 가 받은 에러를 window.onerror 로 올리지 않아 여기서 보낸다
  useEffect(() => {
    captureException(error);
  }, [error]);

  return (
    <html lang="ko">
      <body>
        <title>문제가 생겼어요 | Cupik</title>
        <h1>문제가 생겼어요</h1>
        <p>잠시 뒤에 다시 시도해 주세요.</p>
        <button type="button" onClick={retry}>
          다시 시도
        </button>
      </body>
    </html>
  );
}
