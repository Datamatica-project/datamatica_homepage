"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { glassProducts } from "@/data";
import { ArrowRightCircle } from "../Icons";
import { MaskLine, useInView, useLineSwap, type LineTiming } from "./LineSwap";
import PurchaseInquiry from "./PurchaseInquiry";

// 제품이 6개라 자동 전환은 두지 않고, 썸네일을 눌러 바꾼다. 등장 효과(화면에 들어올 때마다)만 로봇 섹션과 맞춘다.
const MAX_LINES = 4; // Smart Glasses(eyebrow) 1 + 모델명 1 + 설명 2
// 썸네일을 자주 눌러 비교하는 섹션이라 로봇 섹션(420ms / 55ms)보다 빠르게 전환한다.
const TIMING: LineTiming = { lineMs: 260, staggerMs: 30 };

export default function OurSmartGlasses() {
  const total = glassProducts.length;
  const { current, shown, copyOut, goTo } = useLineSwap(
    total,
    MAX_LINES,
    TIMING
  );
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const router = useRouter();
  const [sectionRef, inView] = useInView<HTMLElement>();

  const onTabKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next = (current + (e.key === "ArrowRight" ? 1 : -1) + total) % total;
    goTo(next);
    tabRefs.current[next]?.focus();
  };

  const copy = glassProducts[shown];
  let line = 0;
  const copyHidden = copyOut || !inView;
  const fadeIn = `transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
    inView ? "translate-y-0 opacity-100" : "translate-y-[12px] opacity-0"
  }`;

  return (
    <section
      ref={sectionRef}
      className="overflow-x-clip pt-[clamp(40px,5vw,72px)] pb-[clamp(24px,4vw,48px)]"
      aria-roledescription="carousel"
      aria-label="스마트 글라스 제품 소개"
    >
      {/* 왼쪽 글 | 오른쪽 큰 대표 이미지 / 아래 줄: 라인업 썸네일 (로봇 섹션과 다른 레이아웃으로 반복감을 줄임)
          폭은 바로 아래 Our Business 이하 섹션과 같은 1000px → 제목 시작선이 맞는다.
          (로보틱스는 배경이 꽉 차는 무대 섹션이라 GNB·Footer와 같은 1200px 유지) */}
      <div className="mx-auto grid max-w-[1000px] grid-cols-1 gap-x-[40px] gap-y-[28px] px-[24px] min-[860px]:gap-y-[56px] min-[860px]:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] min-[860px]:items-center">
        {/* 왼쪽: 모델명 + 설명 (줄 전환) + 자세히보기
            모바일은 로보틱스와 같은 순서로, 이 열을 contents로 풀어 순서를 따로 준다:
            제목(1) → 이미지(2) → 썸네일(3) → 설명(4) → 자세히보기·구매 문의(5). 간격은 grid gap-y가 맡는다. */}
        <div className="contents min-[860px]:block min-[860px]:col-start-1 min-[860px]:row-start-1">
          <div className="order-1 min-[860px]:order-none">
            <p className="mb-[8px] text-[14px] text-description md:text-[20px]">
              <MaskLine index={line++} out={!inView} timing={TIMING}>
                Smart Glasses
              </MaskLine>
            </p>
            <div aria-live="polite">
              <h2 className="whitespace-nowrap text-[26px] md:text-[40px] font-bold text-normal-text">
                <MaskLine index={line++} out={copyHidden} timing={TIMING}>
                  {copy.name}
                </MaskLine>
              </h2>
            </div>
          </div>
          {/* 분류(category)는 홈에서 빼고 상세 페이지에서 설명한다. 이미지 대체 텍스트에만 사용.
              설명은 로보틱스 섹션 오른쪽 설명과 같은 스타일 */}
          <div aria-live="polite" className="order-4 min-[860px]:order-none">
            <p className="text-[14px] min-[860px]:mt-[14px] leading-[1.7] text-[#3f444c] dark:text-[#c3c8cf]">
              {copy.description.map((text) => (
                <MaskLine
                  key={text}
                  index={line++}
                  out={copyHidden}
                  timing={TIMING}
                >
                  {text}
                </MaskLine>
              ))}
            </p>
          </div>
          <div className="order-5 min-[860px]:order-none">
            <Link
              href={`/smart-glasses?tab=${glassProducts[current].id}`}
              className="group/cta inline-flex min-[860px]:mt-[28px] min-h-[44px] items-center gap-[12px] text-[17px] font-semibold text-normal-text transition-colors duration-[250ms] hover:text-main focus-visible:text-main"
            >
              {/* 링크 자체에 transition-colors가 있어 페이드인은 안쪽 span에 둔다 */}
              <span
                className={`inline-flex items-center gap-[12px] ${fadeIn}`}
                style={{ transitionDelay: inView ? "300ms" : "0ms" }}
              >
                <ArrowRightCircle
                  size={28}
                  className="shrink-0 transition-transform duration-[250ms] group-hover/cta:translate-x-[2px]"
                />
                자세히보기
              </span>
            </Link>
            <PurchaseInquiry
              productId={glassProducts[current].id}
              className={fadeIn}
              style={{ transitionDelay: inView ? "380ms" : "0ms" }}
            />
          </div>
        </div>

        {/* 오른쪽: 대표 이미지. 제품마다 한 장씩 겹쳐 두고 페이드 + 살짝 미끄러짐
            1200px 이상에서는 오른쪽으로 100px 넘쳐 GNB 정렬선(1200px)까지 키운다.
            글·썸네일 정렬선(1000px)은 그대로 두고 제품 이미지만 크게 보이게 하기 위함 */}
        <div className="relative order-2 aspect-[16/9] min-[860px]:order-none min-[860px]:col-start-2 min-[860px]:row-start-1 min-[1200px]:-mr-[100px]">
          {/* 바닥 그림자 */}
          <div className="absolute left-[18%] right-[18%] bottom-[12%] h-[7%] rounded-full bg-[radial-gradient(rgb(0_0_0/.14),transparent_70%)]" />
          {glassProducts.map((p, i) => {
            const on = inView && i === current;
            return (
              <div
                key={p.id}
                id={`glass-slide-${p.id}`}
                role="tabpanel"
                aria-labelledby={`glass-tab-${p.id}`}
                aria-hidden={i !== current}
                className="absolute inset-0 [transition:opacity_.5s,transform_.7s_cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none"
                style={{
                  opacity: on ? 1 : 0,
                  transform: on ? "none" : "translateX(32px)",
                }}
              >
                <Image
                  src={p.image}
                  alt={`${p.name} ${p.category}`}
                  fill
                  sizes="(min-width: 1200px) 720px, (min-width: 860px) 620px, 100vw"
                  className="object-contain"
                />
              </div>
            );
          })}
        </div>

        {/* 아래 줄: 라인업 썸네일 (탭). 화면 폭에 맞춰 줄어들고, 넘치면 가로 스크롤.
            칸마다 감싸는 div가 너비를 정하고, 버튼은 그 폭을 꽉 채운다. */}
        <div
          role="tablist"
          aria-label="스마트 글라스 제품 선택"
          onKeyDown={onTabKeyDown}
          className={`order-3 -my-[8px] flex gap-[12px] min-[860px]:order-none overflow-x-auto py-[8px] [scrollbar-width:none] min-[860px]:col-span-2 ${fadeIn}`}
          style={{ transitionDelay: inView ? "450ms" : "0ms" }}
        >
          {glassProducts.map((p, i) => {
            const selected = i === current;
            return (
              <div
                key={p.id}
                role="none"
                className={`flex w-[140px] shrink-0 flex-col min-[860px]:w-auto min-[860px]:min-w-[120px] min-[860px]:max-w-[168px] min-[860px]:flex-1 ${
                  // 안경 ↔ 함께 쓰는 기기 구분: 칸 사이 간격(12px) 한가운데에 세로선 → 박스 폭은 다른 칸과 같게 유지
                  p.device
                    ? "relative before:absolute before:top-0 before:bottom-0 before:-left-[6.5px] before:w-px before:bg-[#e6e8ec] before:content-[''] dark:before:bg-[#2a2e35]"
                    : ""
                }`}
              >
                <button
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`glass-tab-${p.id}`}
                  aria-controls={`glass-slide-${p.id}`}
                  aria-selected={selected}
                  // 모든 탭이 Tab 키로 차례대로 포커스되도록 tabIndex를 따로 주지 않는다 (방향키 이동도 함께 지원)
                  // 이미 선택된 썸네일을 한 번 더 누르면 자세히보기와 같은 상세 페이지 탭으로 이동한다
                  onClick={() =>
                    selected
                      ? router.push(`/smart-glasses?tab=${p.id}`)
                      : goTo(i)
                  }
                  // 선택: 메인 레드 테두리 / 비선택: 이름을 읽을 수 있는 회색, 호버 시 살짝 떠오름
                  className={`flex w-full cursor-pointer flex-col gap-[8px] rounded-[14px] border-2 bg-white px-[10px] pt-[10px] pb-[12px] text-left text-[14px] font-semibold transition-[color,border-color,transform,box-shadow] duration-200 motion-reduce:transition-none dark:bg-[#26272b] ${
                    selected
                      ? "border-main text-normal-text"
                      : "border-transparent text-[#8a9099] hover:-translate-y-[3px] hover:text-[#3f444c] hover:shadow-[0_6px_16px_rgb(0_0_0/.06)] dark:text-[#5a6069]"
                  }`}
                >
                  <span className="relative block aspect-[16/9] w-full">
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      sizes="168px"
                      className="object-contain"
                    />
                  </span>
                  {p.name}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
