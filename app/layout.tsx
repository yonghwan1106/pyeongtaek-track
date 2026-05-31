import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "평택 시민제안 정책추적 대시보드 · PT-Track",
  description:
    "‘의회에 바란다’ 5,118건 시민 목소리를 분류·추적·공개하여 조례·예산·행정사무감사로 연결하는 평택형 의정반영 추적 시스템. 2026 평택시의회 정책 아이디어 공모 시연용 프로토타입.",
  metadataBase: new URL("https://pyeongtaek-track.vercel.app"),
  openGraph: {
    title: "평택 시민제안 정책추적 대시보드 · PT-Track",
    description:
      "답변으로 끝나는 민원에서 정책으로 이어지는 제안으로 — 5,118건 시민 목소리를 정책 자산으로",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
