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

export default function RootLayout({ children }: LayoutProps<"/">): ReactNode {
  return (
    <html lang="ko" className={`${notoSansKr.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
