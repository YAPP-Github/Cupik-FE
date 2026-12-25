export type DeploymentKind = "production" | "develop" | "preview" | "local";

interface VercelDeployment {
  /** VERCEL_ENV */
  targetName: string | undefined;
  /** VERCEL_GIT_COMMIT_REF */
  branchName: string | undefined;
}

/**
 * 어느 배포인지 정한다. Sentry 에서 에러를 나눠 보는 environment 로 쓴다.
 * Vercel 은 `main` 자동 배포(cupik-dev)와 PR 배포를 둘 다 VERCEL_ENV=preview 로 주므로 브랜치 이름으로 가른다.
 * Vercel 배포가 아니면(로컬, CI, `vercel dev`) "local" 이다.
 */
export function getDeploymentKind({ targetName, branchName }: VercelDeployment): DeploymentKind {
  if (targetName === "production") return "production";
  if (targetName !== "preview") return "local";
  return branchName === "main" ? "develop" : "preview";
}
