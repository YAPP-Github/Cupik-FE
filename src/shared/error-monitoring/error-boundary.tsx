"use client";

import { captureReactException } from "@sentry/nextjs";
import type { ReactNode } from "react";
import {
  type ErrorBoundaryProps,
  // 화면 코드가 이 파일의 ErrorBoundary 만 쓰도록 .oxlintrc.json 이 다른 곳의 직접 import 를 막는다
  ErrorBoundary as ReactErrorBoundary,
} from "react-error-boundary";

/**
 * 받은 에러를 Sentry 로 보내는 react-error-boundary.
 * React 는 경계가 받은 에러를 window.onerror 로 올리지 않아 Sentry 가 스스로 알지 못한다.
 */
export function ErrorBoundary(props: ErrorBoundaryProps): ReactNode {
  const handleError: ErrorBoundaryProps["onError"] = (error, errorInfo) => {
    captureReactException(error, errorInfo);
    props.onError?.(error, errorInfo);
  };

  return <ReactErrorBoundary {...props} onError={handleError} />;
}
