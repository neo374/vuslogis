import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "VUS Logis | AI 기반 산업폐기물 수집운반 전문기업",
  description:
    "브이유에스로지스는 AI 기반 폐기물 수집운반 솔루션을 운영하는 VUS의 자회사로, 산업폐기물 수집운반 전문기업입니다.",
  keywords: "폐기물, 수집운반, 산업폐기물, AI, VUS, 브이유에스로지스",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="font-sans antialiased text-gray-900 bg-white">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
