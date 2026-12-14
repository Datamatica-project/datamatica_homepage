import React from "react";
import Image from "next/image";
import {
  PC_CARD_TEXT,
  getGlassDetail,
  glassUses,
  type GlassDetail,
} from "@/data/smartGlasses";
import FeatureGrid from "@/components/robotics/FeatureGrid";
import InquiryBanner from "@/components/robotics/InquiryBanner";
import { InquiryCtaLink } from "@/components/robotics/InquiryCta";
import PanelIntro from "@/components/robotics/PanelIntro";
import { Reveal, RevealItem } from "@/components/robotics/Reveal";
import SpecSection, { PANEL_H3_CLASS } from "@/components/robotics/SpecSection";
import GlassDevSection from "./GlassDevSection";
import { GlassTabLink } from "./GlassTabs";

// AR 글라스 탭 하단: 함께 쓰는 미니 PC 카드 → 누르면 FoldX86 탭으로 이동
function PcCard() {
  const pc = getGlassDetail("foldx86");
  return (
    <GlassTabLink
      tab="foldx86"
      className="group mt-[56px] grid items-center gap-[20px] rounded-[24px] border border-[#e8e8e8] bg-white p-[20px] break-keep transition-[border-color,translate] duration-200 hover:-translate-y-[2px] hover:border-normal-text min-[860px]:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] min-[860px]:gap-[40px] min-[860px]:p-[32px] dark:border-[#3c3c3e] dark:bg-[#282829]"
    >
      <div className="relative aspect-4/3 overflow-hidden rounded-[16px] bg-[linear-gradient(180deg,#d3d7dd,#f1f3f5)] dark:bg-[linear-gradient(180deg,#101216,#2b2f36)]">
        <Image
          src={pc.image}
          alt={`${pc.name} ${pc.category}`}
          fill
          sizes="(min-width: 860px) 400px, 100vw"
          className="object-contain p-[8%]"
        />
      </div>
      <div>
        <p className="mb-[8px] text-[13px] font-semibold text-main">
          함께 쓰는 기기
        </p>
        <h3 className="text-[26px] font-bold tracking-[-.02em] text-normal-text">
          {pc.name} 미니 PC
        </h3>
        <p className="mt-[8px] text-[15px] leading-[1.7] text-description">
          {PC_CARD_TEXT}
        </p>
        <span className="mt-[18px] inline-flex items-center gap-[6px] font-bold text-normal-text transition-colors group-hover:text-main">
          미니 PC 자세히 보기
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden
          >
            <path d="M5 12h14m-6-6 6 6-6 6" />
          </svg>
        </span>
      </div>
    </GlassTabLink>
  );
}

// 산업용(AR10-W) 탭: 사양 표 대신 활용 분야 카드
function UsesBlock({ note }: { note?: string }) {
  return (
    <div className="mt-[56px] break-keep">
      <h3 className={PANEL_H3_CLASS}>활용 분야</h3>
      <Reveal className="grid list-none grid-cols-2 gap-[10px] min-[860px]:grid-cols-4 min-[860px]:gap-[16px]">
        {glassUses.map((u, i) => (
          <RevealItem
            key={u.name}
            index={i}
            className="rounded-[20px] border border-[#e8e8e8] bg-white px-[18px] py-[20px] min-[860px]:px-[24px] min-[860px]:py-[28px] dark:border-[#3c3c3e] dark:bg-[#282829]"
          >
            <span
              aria-hidden
              className="mb-[20px] grid h-[52px] w-[52px] place-items-center rounded-full bg-main/10 text-main"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={u.icon} />
              </svg>
            </span>
            <h4 className="mb-[6px] text-[17px] font-bold text-normal-text">
              {u.name}
            </h4>
            <p className="text-[14px] leading-[1.6] text-description">
              {u.description}
            </p>
          </RevealItem>
        ))}
      </Reveal>
      {note && <p className="mt-[16px] text-[12px] text-description">{note}</p>}
    </div>
  );
}

// 제품 탭 = 인트로 + 특징 + 사양(또는 활용 분야) + 탭별 카드 + 맞춤 개발 + 도입 문의
export default function GlassPanel({ glass }: { glass: GlassDetail }) {
  return (
    <>
      <PanelIntro
        variant="wide"
        category={glass.eyebrow}
        title={glass.name}
        lead={glass.lead}
        description={glass.description}
        image={glass.image}
        imageAlt={`${glass.name} ${glass.category}`}
      />

      <FeatureGrid features={glass.features} />

      {glass.spec && glass.source && (
        <SpecSection
          rows={glass.spec}
          moreRows={glass.specMore}
          source={glass.source}
        />
      )}
      {glass.extra === "uses" && <UsesBlock note={glass.usesNote} />}
      {glass.extra === "pcCard" && <PcCard />}

      <GlassDevSection glassId={glass.id} />

      <InquiryBanner
        title="우리 현장에 맞는 글라스가 필요하신가요?"
        text="제품 도입부터 맞춤 기능 개발까지 함께 검토합니다."
        cta={<InquiryCtaLink productId={glass.id} />}
      />
    </>
  );
}
