import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  // tsconfig 의 @/* 별칭을 Vite 가 직접 읽는다
  resolve: { tsconfigPaths: true },
  test: {
    environment: "happy-dom",
    // describe·it·expect 를 import 없이 쓴다. 타입은 vitest.setup.ts 가 불러온다
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    // 아직 테스트가 없어도 CI 가 실패하지 않게 한다
    passWithNoTests: true,
  },
});
