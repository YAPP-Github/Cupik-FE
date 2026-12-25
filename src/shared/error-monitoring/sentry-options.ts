import type { Breadcrumb, ErrorEvent, ExhaustiveDataCollection } from "@sentry/nextjs";

import { removeEmails } from "./remove-emails";

/** SDK 가 스스로 모으는 정보를 모두 끈다. SDK 가 새 항목을 더하면 타입 에러가 나서 여기서 정하게 된다 */
const DATA_COLLECTION = {
  userInfo: false,
  cookies: false,
  // 어느 브라우저에서 난 에러인지는 알아야 해서 User-Agent 만 남긴다
  httpHeaders: { request: { allow: ["user-agent"] }, response: false },
  httpBodies: [],
  urlQueryParams: false,
  graphQL: { document: false, variables: false },
  genAI: { inputs: false, outputs: false },
  mcp: { inputs: false, outputs: false },
  databaseQueryData: false,
  queues: false,
  // 지역 변수에 이메일이나 토큰이 들어 있을 수 있다
  stackFrameVariables: false,
  // 에러 줄 위아래로 보여 줄 소스 줄 수. 개인정보가 아니라 SDK 기본값을 쓴다
  frameContextLines: 5,
} satisfies ExhaustiveDataCollection;

/** 에러 메시지에 섞인 이메일을 지운다 */
export const removeEmailsFromEvent = (event: ErrorEvent): ErrorEvent => {
  const exceptions = event.exception?.values;
  if (!exceptions) return event;

  return {
    ...event,
    exception: {
      ...event.exception,
      values: exceptions.map((exception) => ({
        ...exception,
        value: removeEmails(exception.value ?? ""),
      })),
    },
  };
};

/**
 * 브라우저와 서버의 Sentry.init 이 함께 쓰는 설정.
 * DSN 이 없거나 Vercel 배포가 아니면 꺼진다. DEPLOYMENT_KIND 는 next.config.ts 가 빌드 때 값을 박아 넣는다.
 * 성능 추적(tracesSampleRate)은 켜지 않는다.
 */
export const SENTRY_OPTIONS = {
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.DEPLOYMENT_KIND,
  enabled: Boolean(process.env.NEXT_PUBLIC_SENTRY_DSN) && process.env.DEPLOYMENT_KIND !== "local",
  dataCollection: DATA_COLLECTION,
  // 콘솔에 찍은 내용은 무엇이 들어 있을지 몰라 에러 직전 기록(breadcrumb)에서 뺀다
  beforeBreadcrumb: (breadcrumb: Breadcrumb) =>
    breadcrumb.category === "console" ? null : breadcrumb,
  beforeSend: removeEmailsFromEvent,
};
