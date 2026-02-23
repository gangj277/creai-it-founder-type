import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
  ),
  title: "당신은 어떤 창업가 형인가요?",
  description:
    "15개의 시나리오 퀴즈로 알아보는 나의 창업가 유형. AI가 분석하는 10가지 창업가 유형 중 나는 어디에 해당할까? CREAI+IT 제공.",
  openGraph: {
    title: "당신은 어떤 창업가 형인가요?",
    description:
      "15개의 시나리오 퀴즈로 알아보는 나의 창업가 유형. AI가 분석하는 10가지 창업가 유형 중 나는 어디에 해당할까?",
    siteName: "창업가 유형 테스트 | CREAI+IT",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* CREAI+IT branded topbar */}
        <nav className="topbar">
          <a
            href="https://creai-it.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="topbar-logo"
          >
            CREAI+IT
          </a>
          <span className="topbar-divider" aria-hidden="true" />
          <span className="topbar-tagline">AI &times; 창업 학회</span>
        </nav>

        {children}
      </body>
    </html>
  );
}
