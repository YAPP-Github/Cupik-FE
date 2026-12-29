import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { AppProviders } from "@/app";

import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Cupik", template: "%s | Cupik" },
};

// 값이 없으면(로컬, CI, 포크 PR) GA 스크립트를 넣지 않는다.
// 화면 이동 페이지뷰는 GA 의 향상된 측정("브라우저 기록 이벤트에 따른 페이지 변경")이 보낸다. 코드에서 page_view 를 또 보내면 두 번 센다
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function RootLayout({ children }: LayoutProps<"/">): ReactNode {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col font-sans">
        <AppProviders>{children}</AppProviders>
        {GA_MEASUREMENT_ID && <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />}
      </body>
    </html>
  );
}
