import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import InquiryBanner from "@/components/robotics/InquiryBanner";
import RoboticsInquiryCta, {
  InquiryCtaLink,
} from "@/components/robotics/InquiryCta";
import RobotPanel from "@/components/robotics/RobotPanel";
import RoboticsTabs, {
  RoboticsTabsView,
} from "@/components/robotics/RoboticsTabs";
import UsePanel from "@/components/robotics/UsePanel";
import { ROBOTICS_TABS, getRobotDetail } from "@/data/robotics";
import React, { Suspense } from "react";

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

const PANELS = {
  tron2: <RobotPanel robot={getRobotDetail("tron2")} />,
  oli: <RobotPanel robot={getRobotDetail("oli")} />,
  use: <UsePanel />,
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
      <div className="max-w-[1000px] mx-auto px-[24px]">
        {/* ?tab= 값은 브라우저에서만 알 수 있어, 정적 HTML에는 첫 탭 화면을 담아 둔다 */}
        <Suspense
          fallback={<RoboticsTabsView activeId="tron2" panels={PANELS} />}
        >
          <RoboticsTabs panels={PANELS} />
        </Suspense>
        <InquiryBanner
          title="현장에 맞는 로봇 솔루션이 필요하신가요?"
          text="도입 상담부터 기능 개발까지 함께 검토합니다."
          cta={
            // 정적 HTML 단계에서는 첫 탭(탭 화면의 fallback과 같은 제품)으로 연결한다
            <Suspense
              fallback={<InquiryCtaLink productId={ROBOTICS_TABS[0].id} />}
            >
              <RoboticsInquiryCta />
            </Suspense>
          }
        />
      </div>
      <Footer />
    </main>
  );
}
