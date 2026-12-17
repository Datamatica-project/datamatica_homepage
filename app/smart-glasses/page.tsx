import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import GlassPanel from "@/components/smart-glasses/GlassPanel";
import GlassTabs, {
  GlassTabsView,
} from "@/components/smart-glasses/GlassTabs";
import { GLASS_TABS, getGlassDetail, type GlassId } from "@/data/smartGlasses";
import React, { Suspense } from "react";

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

const PANELS = Object.fromEntries(
  GLASS_TABS.map((t) => [t.id, <GlassPanel key={t.id} glass={getGlassDetail(t.id)} />])
) as Record<GlassId, React.ReactNode>;

export default function page() {
  return (
    <main className="bg-[#F6F7F9] dark:bg-[#1c1c1e]">
      <Header
        breadcrumbLabel="스마트 글라스"
        title="스마트 글라스"
        description="일상부터 산업 현장까지, 눈앞에 펼쳐지는 스마트 디바이스를 소개합니다."
        watermark="Smart Glasses"
      />
      <div className="max-w-[1000px] mx-auto px-[24px]">
        {/* ?tab= 값은 브라우저에서만 알 수 있어, 정적 HTML에는 첫 탭 화면을 담아 둔다 */}
        <Suspense
          fallback={
            <GlassTabsView activeId={GLASS_TABS[0].id} panels={PANELS} />
          }
        >
          <GlassTabs panels={PANELS} />
        </Suspense>
      </div>
      <Footer />
    </main>
  );
}
