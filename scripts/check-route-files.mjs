/**
 * app/ 에는 Next.js 가 정한 이름의 파일만 둔다.
 * 화면 코드는 src/pages 의 slice 에 두고, app/ 의 page.tsx 는 그 slice 를 다시 내보내기만 한다.
 * 이름 목록: https://nextjs.org/docs/app/api-reference/file-conventions
 */
import { readdirSync } from "node:fs";
import path from "node:path";

const ROUTES_DIR = "app";
const NEXT_ROUTE_FILE_NAMES = new Set([
  "page",
  "layout",
  "template",
  "loading",
  "error",
  "global-error",
  "not-found",
  "forbidden",
  "unauthorized",
  "default",
  "route",
  "opengraph-image",
  "twitter-image",
  "icon",
  "apple-icon",
  "sitemap",
  "robots",
  "manifest",
]);
const SCRIPT_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx"]);

const isMisplacedRouteFile = (filePath) => {
  const extension = path.extname(filePath);
  return (
    SCRIPT_EXTENSIONS.has(extension) &&
    !NEXT_ROUTE_FILE_NAMES.has(path.basename(filePath, extension))
  );
};

const misplacedFiles = readdirSync(ROUTES_DIR, { recursive: true })
  .map((relativePath) => path.join(ROUTES_DIR, relativePath))
  .filter(isMisplacedRouteFile);

for (const filePath of misplacedFiles) {
  console.error(
    `${filePath}: app/ 에는 Next.js 라우트 파일(page·layout·route 등)만 둔다 → 화면 코드는 src/pages/<화면> slice 로 옮긴다`,
  );
}
process.exitCode = misplacedFiles.length === 0 ? 0 : 1;
