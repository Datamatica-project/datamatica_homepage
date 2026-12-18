import React from "react";
import Image from "next/image";
import {
  GLASS_ICONS,
  PC_CARD_TEXT,
  getGlassDetail,
  type GlassDetail,
  type GlassFunction,
} from "@/data/smartGlasses";
import FeatureGrid from "@/components/robotics/FeatureGrid";
import InquiryBanner from "@/components/robotics/InquiryBanner";
import { InquiryCtaLink } from "@/components/robotics/InquiryCta";
import PanelIntro from "@/components/robotics/PanelIntro";
import { Reveal, RevealItem } from "@/components/robotics/Reveal";
import SpecSection, { PANEL_H3_CLASS } from "@/components/robotics/SpecSection";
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

const CARD_CLASS =
  "border border-[#e8e8e8] bg-white dark:border-[#3c3c3e] dark:bg-[#282829]";

// 주요 기능: 픽토그램 카드. 6개 이상이면 두 줄로 나눠 카드가 너무 좁아지지 않게 한다.
// 모바일은 2열, 홀수 개면 마지막 카드가 한 줄을 다 쓴다.
function FunctionCards({
  items,
  note,
}: {
  items: GlassFunction[];
  note?: string;
}) {
  const cols = items.length > 5 ? Math.ceil(items.length / 2) : items.length;
  return (
    <div className="mt-[72px] break-keep">
      <h3 className={PANEL_H3_CLASS}>주요 기능</h3>
      <Reveal
        className="grid list-none grid-cols-2 gap-[10px] max-[859px]:[&>li:last-child:nth-child(odd)]:col-span-2 min-[860px]:grid-cols-[repeat(var(--cols),minmax(0,1fr))] min-[860px]:gap-[16px]"
        style={{ "--cols": cols } as React.CSSProperties}
      >
        {items.map((f, i) => (
          <RevealItem
            key={f.name}
            index={i}
            className={`${CARD_CLASS} rounded-[20px] px-[18px] py-[20px] min-[860px]:px-[24px] min-[860px]:py-[28px]`}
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
                <path d={GLASS_ICONS[f.icon]} />
              </svg>
            </span>
            <h4 className="mb-[6px] text-[17px] font-bold text-normal-text">
              {f.name}
            </h4>
            <p className="text-[14px] leading-[1.6] text-description">
              {f.description}
            </p>
          </RevealItem>
        ))}
      </Reveal>
      {note && <p className="mt-[16px] text-[12px] text-description">{note}</p>}
    </div>
  );
}

// 태그 한 줄: 연결할 수 있는 기기 · 이런 곳에서 씁니다
function TagList({
  title,
  items,
  note,
}: {
  title: string;
  items: string[];
  note?: string;
}) {
  return (
    <div className="mt-[72px] break-keep">
      <h3 className={PANEL_H3_CLASS}>{title}</h3>
      <ul className="flex list-none flex-wrap gap-[10px]">
        {items.map((t) => (
          <li
            key={t}
            className={`${CARD_CLASS} rounded-full px-[14px] py-[8px] text-[14px] font-semibold text-normal-text min-[860px]:px-[18px] min-[860px]:py-[10px] min-[860px]:text-[15px]`}
          >
            {t}
          </li>
        ))}
      </ul>
      {note && <p className="mt-[12px] text-[12px] text-description">{note}</p>}
    </div>
  );
}

// 제품 탭 = 인트로 + 특징 + 주요 기능 + (연결 기기) + 활용 장면 + 사양 + (미니 PC 카드) + 도입 문의.
// 맞춤 소프트웨어 개발 메시지는 별도 섹션 대신 문의 배너 문구에 담는다.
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

      <FunctionCards items={glass.functions} note={glass.functionsNote} />
      {glass.devices && (
        <TagList
          title="연결할 수 있는 기기"
          items={glass.devices.items}
          note={glass.devices.note}
        />
      )}
      <TagList title="이런 곳에서 씁니다" items={glass.scenes} />

      <SpecSection
        rows={glass.spec}
        moreRows={glass.specMore}
        source={glass.source}
      />
      {glass.withPcCard && <PcCard />}

      <InquiryBanner
        title="우리 현장에 맞는 글라스가 필요하신가요?"
        text="제품 도입부터 업무에 맞춘 소프트웨어 개발까지 함께 검토합니다."
        cta={<InquiryCtaLink productId={glass.id} />}
      />
    </>
  );
}
