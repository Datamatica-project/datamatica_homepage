import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import React from "react";

const DESCRIPTION =
  "DataMatica의 로보틱스 제품을 소개합니다. 모듈형 로봇 TRON 2와 휴머노이드 로봇 OLI를 기반으로 산업 현장에 맞는 로봇 솔루션과 맞춤형 기능 개발을 제공합니다.";

export const metadata: Metadata = {
  title: "로보틱스",
  description: DESCRIPTION,
  alternates: { canonical: "/robotics" },
  openGraph: {
    title: "로보틱스 | DataMatica",
    description: DESCRIPTION,
    url: "/robotics",
  },
};

export default function page() {
  return (
    <main className="bg-[#F6F7F9] dark:bg-[#1c1c1e]">
      <Header
        breadcrumbLabel="로보틱스"
        title="로보틱스"
        description="산업 현장을 움직이는 지능형 로봇 솔루션을 소개합니다."
        watermark="Robotics"
      />
      {/* TODO: 제품 소개 콘텐츠 (TRON 2, OLI) — 구현_작업_정리.md 2장 참고 */}
      <section className="max-w-[1000px] mx-auto px-[24px] min-h-[40vh]" />
      <Footer />
    </main>
  );
}
