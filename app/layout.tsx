import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import type { ReactNode } from "react";

import { AppProviders } from "@/app";

import "./globals.css";

// 한국어 서비스라 한글 글리프가 있는 글꼴을 쓴다. next/font 가 빌드 때 받아 자체 호스팅한다
const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Cupik", template: "%s | Cupik" },
};

// 값이 없으면(로컬, CI, 포크 PR) GA 스크립트를 넣지 않는다.
// 화면 이동 페이지뷰는 GA 의 향상된 측정("브라우저 기록 이벤트에 따른 페이지 변경")이 보낸다. 코드에서 page_view 를 또 보내면 두 번 센다
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function RootLayout({ children }: LayoutProps<"/">): ReactNode {
  return (
    <html lang="ko" className={`${notoSansKr.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <AppProviders>{children}</AppProviders>
        {GA_MEASUREMENT_ID && <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />}
      </body>
    </html>
  );
}
