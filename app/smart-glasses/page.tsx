import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import React from "react";

const DESCRIPTION =
  "DataMatica의 스마트 글라스 제품을 소개합니다. AI 글라스, AR 글라스, 산업용 글라스까지 다양한 제품군과 고객 맞춤형 애플리케이션 개발을 제공합니다.";

export const metadata: Metadata = {
  title: "스마트 글라스",
  description: DESCRIPTION,
  alternates: { canonical: "/smart-glasses" },
  openGraph: {
    title: "스마트 글라스 | DataMatica",
    description: DESCRIPTION,
    url: "/smart-glasses",
  },
};

export default function page() {
  return (
    <main className="bg-[#F6F7F9] dark:bg-[#1c1c1e]">
      <Header
        breadcrumbLabel="스마트 글라스"
        title="스마트 글라스"
        description="일상부터 산업 현장까지, 눈앞에 펼쳐지는 스마트 디바이스를 소개합니다."
        watermark="Smart Glasses"
      />
      {/* TODO: 제품 소개 콘텐츠 (Spaexi 6종) — 구현_작업_정리.md 3장 참고 */}
      <section className="max-w-[1000px] mx-auto px-[24px] min-h-[40vh]" />
      <Footer />
    </main>
  );
}
