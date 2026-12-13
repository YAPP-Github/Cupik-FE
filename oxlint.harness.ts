import { createHarnessConfig } from "@donghyun1998/oxlint-preset";

export default createHarnessConfig({
  promotedRuleIds: "all",
  apiFiles: ["**/api/**"],
  exhaustiveCheckerNames: ["exhaustiveTypeChecker"],
});
