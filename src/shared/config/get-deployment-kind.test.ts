import { getDeploymentKind } from "./get-deployment-kind";

describe("getDeploymentKind", () => {
  it.each([
    ["운영 배포", "production", "production", "production"],
    ["main 을 운영에 직접 배포", "production", "main", "production"],
    ["main 자동 배포", "preview", "main", "develop"],
    ["PR 배포", "preview", "feat/login", "preview"],
    ["vercel dev", "development", "main", "local"],
    ["Vercel 밖(로컬, CI)", undefined, undefined, "local"],
  ])("%s", (_name, targetName, branchName, expected) => {
    expect(getDeploymentKind({ targetName, branchName })).toBe(expected);
  });
});
