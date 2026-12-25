import { createHarnessConfig } from "@donghyun1998/oxlint-preset";

export default createHarnessConfig({
  promotedRuleIds: "all",
  apiFiles: ["**/api/**"],
  exhaustiveCheckerNames: ["exhaustiveTypeChecker"],
  // global-error 는 에러를 넘겨받아 그리는 화면이라, 받은 에러를 effect 에서 보내는 것이 Next.js 공식 방식이다
  effectAllowedFiles: ["**/pages/global-error/**"],
  // 터미널에 결과를 찍는 CLI 도구 스크립트라 console·매직넘버 같은 앱 코드 규칙이 맞지 않는다
  excludedFiles: ["**/scripts/**"],
});
