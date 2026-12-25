"use client";

import type { ReactNode } from "react";

import { useErrorReport } from "@/shared/error-monitoring";

interface GlobalErrorPageProps {
  error: Error;
  retry: () => void;
}

/** 루트 레이아웃까지 실패했을 때 문서 전체를 대신한다. globals.css 가 적용된다고 믿을 수 없다 */
export function GlobalErrorPage({ error, retry }: GlobalErrorPageProps): ReactNode {
  useErrorReport(error);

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
