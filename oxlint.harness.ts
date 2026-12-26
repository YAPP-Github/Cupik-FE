import { createHarnessConfig } from "@donghyun1998/oxlint-preset";

export default createHarnessConfig({
  promotedRuleIds: "all",
  apiFiles: ["**/api/**"],
  exhaustiveCheckerNames: ["exhaustiveTypeChecker"],
  // 에러 화면이 받은 에러를 effect 에서 보내는 것이 Next.js·Sentry 공식 방식이라 그 훅만 허용한다
  effectAllowedFiles: ["**/error-monitoring/use-error-report.ts"],
  // 터미널에 결과를 찍는 CLI 도구 스크립트라 console·매직넘버 같은 앱 코드 규칙이 맞지 않는다
  excludedFiles: ["**/scripts/**"],
});
