/**
 * 화면 상태 조합마다 스크린샷을 찍는다. PR 의 바뀌기 전·후 비교용이다(.claude/skills/write-pr).
 *
 * 사용: node scripts/capture-screens.mjs <base-url> <plan.json> <out-dir>
 *
 * plan.json 은 찍을 상태 목록이다. 상태 하나 = 경로(쿼리 포함) × 뷰포트 × 색 모드.
 *   [{ "name": "list-food-mobile", "path": "/posts?category=food", "viewport": "mobile", "colorScheme": "light" }]
 * viewport 는 desktop·mobile, colorScheme 은 light·dark 다.
 */
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const VIEWPORT_SIZES = {
  desktop: { width: 1280, height: 800 },
  mobile: { width: 390, height: 844 },
};

const [baseUrl, planPath, outDir] = process.argv.slice(2);
if (baseUrl === undefined || planPath === undefined || outDir === undefined) {
  console.error("사용: node scripts/capture-screens.mjs <base-url> <plan.json> <out-dir>");
  process.exit(1);
}

const screenStates = JSON.parse(readFileSync(planPath, "utf8"));
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
for (const screenState of screenStates) {
  const page = await browser.newPage({
    viewport: VIEWPORT_SIZES[screenState.viewport],
    colorScheme: screenState.colorScheme,
  });
  await page.goto(new URL(screenState.path, baseUrl).href, { waitUntil: "networkidle" });
  const filePath = path.join(outDir, `${screenState.name}.png`);
  await page.screenshot({ path: filePath, fullPage: true });
  await page.close();
  console.log(filePath);
}
await browser.close();
