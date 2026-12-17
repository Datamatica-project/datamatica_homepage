"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { robotProducts } from "@/data";
import { ArrowRightCircle } from "../Icons";
import { INTRO_WALL_COLOR } from "./constants";
import { MaskLine, useInView, useLineSwap } from "./LineSwap";
import PurchaseInquiry from "./PurchaseInquiry";

// --floor(바닥이 가장 밝은 높이): 데스크톱은 섹션 비율(84%), 모바일은 로봇 발 위치에 맞춘 px.
//   모바일 = 섹션 위 여백 + 제목 높이(118px, md 이상 150px) + 이미지 높이 min(100vw,432px)
// 제품별 스튜디오 배경 톤: 벽은 어둡고 바닥(--floor)에서 가장 밝아진 뒤
// 페이지 배경색(MainPage와 동일)으로 이어져 다음 섹션과 경계 없이 연결된다.
// 다크 모드는 레포 방식(.dark 클래스)에 맞춰 라이트/다크 레이어를 따로 두고 dark: 로 전환한다.
const PAGE_BG = { light: "#F6F7F9", dark: "#1c1c1e" };
const STAGE_THEMES = [
  {
    light: { mid: "#f1f3f5", glow: "rgb(255 255 255 / .9)" },
    dark: { mid: "#2b2f36", glow: "rgb(255 255 255 / .08)" },
    markClass: "text-[#e5e8ec]", // 라이트 모드 워드마크 면 색 (다크 모드는 외곽선만)
  },
  {
    light: { mid: "#e6e9ed", glow: "rgb(255 255 255 / .75)" },
    dark: { mid: "#262a31", glow: "rgb(255 255 255 / .07)" },
    markClass: "text-[#d7dbe1]",
  },
];

type Tone = { mid: string; glow: string };

// 벽 색(INTRO_WALL_COLOR, 인트로 오버레이와 동일) → 바닥(mid) → 페이지 배경색으로 한 방향으로만 밝아진다.
// 중간에 더 진한 정지점을 두면 그 높이에 어두운 띠가 생기므로, 제품 차이는 바닥 밝기·빛 번짐으로만 준다.
const stageGradient = (tone: Tone, wall: string, bg: string) =>
  `radial-gradient(48% 16% at 50% var(--floor), ${tone.glow}, transparent 70%),` +
  `linear-gradient(180deg, ${wall} 0%, ${tone.mid} var(--floor), ${bg} calc(var(--floor) + 7%), ${bg} 100%)`;

// 제품 하나가 머무는 시간(7초)은 탭 진행 바 class(animate-[progressFill_7000ms...])에서 정한다.
const MAX_LINES = 7; // Robotics(eyebrow) 1 + 제품명 1 + 모델명 라벨 1 + 헤드라인 2 + 설명 2

export default function OurRobotics() {
  const total = robotProducts.length;
  // current: 이미지·배경·탭 기준 / shown: 실제로 화면에 쓰인 문구 (퇴장 애니메이션 후 교체)
  const { current, shown, copyOut, goTo } = useLineSwap(total, MAX_LINES);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // 화면 밖에 있을 때는 글씨는 내려가 있고, 이미지는 숨어 있고, 워드마크는 -90°로 대기, 진행 바는 멈춰 있다.
  // 다시 들어올 때마다 등장 효과가 재생된다(보던 제품은 유지, 진행 바만 처음부터).
  const [sectionRef, inView] = useInView<HTMLElement>();

  const onTabKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next = (current + (e.key === "ArrowRight" ? 1 : -1) + total) % total;
    goTo(next);
    tabRefs.current[next]?.focus();
  };

  const copy = robotProducts[shown];
  const markClass = STAGE_THEMES[current % STAGE_THEMES.length].markClass;
  let line = 0; // 왼쪽 제목부터 오른쪽 설명까지 이어서 세는 줄 순서
  const copyHidden = copyOut || !inView; // 제품 전환 중이거나 화면 밖이면 문구를 내려 둔다
  // 워드마크 각도: 지나간 제품 90°(위로 넘어감), 현재 0°, 다음 제품·화면 밖 -90°(아래에서 대기)
  const markAngle = (i: number) =>
    !inView || i > current ? -90 : i < current ? 90 : 0;
  // 화면에 들어오면 보이는 고정 요소(자세히보기·탭) 페이드인
  const fadeIn = `transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
    inView ? "translate-y-0 opacity-100" : "translate-y-[12px] opacity-0"
  }`;

  return (
    <section
      ref={sectionRef}
      className="group relative isolate overflow-hidden [--floor:calc(118px+min(100vw,432px))] md:[--floor:calc(150px+min(100vw,432px))] min-[860px]:[--floor:84%]"
      aria-roledescription="carousel"
      aria-label="로봇 제품 소개"
    >
      {/* 배경: 제품별 레이어를 opacity로 교차 전환 */}
      {robotProducts.map((p, i) => {
        const theme = STAGE_THEMES[i % STAGE_THEMES.length];
        return (
          <div
            key={p.id}
            aria-hidden
            className="absolute inset-0 -z-10 transition-opacity duration-[800ms]"
            style={{ opacity: i === current ? 1 : 0 }}
          >
            <div
              className="absolute inset-0 dark:opacity-0"
              style={{
                backgroundImage: stageGradient(
                  theme.light,
                  INTRO_WALL_COLOR.light,
                  PAGE_BG.light
                ),
              }}
            />
            <div
              className="absolute inset-0 opacity-0 dark:opacity-100"
              style={{
                backgroundImage: stageGradient(
                  theme.dark,
                  INTRO_WALL_COLOR.dark,
                  PAGE_BG.dark
                ),
              }}
            />
          </div>
        );
      })}

      <div className="mx-auto grid max-w-[1200px] grid-cols-1 px-[24px] pt-[40px] pb-[clamp(96px,13vh,128px)] min-[860px]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] min-[860px]:items-center min-[860px]:gap-[24px]">
        {/* 왼쪽: 제품명(줄 전환) + 자세히보기
            모바일(A안)은 이 열을 contents로 풀어 순서를 따로 준다:
            제목(1) → 이미지·워드마크(2) → 탭(3) → 헤드라인·설명(4) → 자세히보기·구매 문의(5) */}
        <div className="contents min-[860px]:relative min-[860px]:z-[2] min-[860px]:block min-[860px]:col-start-1 min-[860px]:row-start-1 min-[860px]:self-start min-[860px]:pt-[clamp(8px,3vh,32px)]">
          <div className="order-1 min-[860px]:order-none">
            <p className="mb-[8px] text-[14px] text-description md:text-[20px]">
              <MaskLine index={line++} out={!inView}>
                Robotics
              </MaskLine>
            </p>
            <div aria-live="polite">
              {/* 다른 섹션 타이틀(SectionTitle h2)과 같은 크기·굵기 */}
              <h2 className="whitespace-nowrap text-[26px] md:text-[40px] font-medium text-normal-text">
                <MaskLine index={line++} out={copyHidden}>
                  <span className="text-main font-bold">
                    {copy.nameKo.highlight}
                  </span>
                  {copy.nameKo.rest}
                </MaskLine>
              </h2>
            </div>
          </div>
          <div className="order-5 min-[860px]:order-none">
            <Link
              href={`/robotics?tab=${robotProducts[current].id}`}
              className="group/cta mt-[28px] inline-flex min-h-[44px] items-center gap-[12px] text-[17px] font-semibold text-normal-text transition-colors duration-[250ms] hover:text-main focus-visible:text-main"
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
              productId={robotProducts[current].id}
              className={fadeIn}
              style={{ transitionDelay: inView ? "380ms" : "0ms" }}
            />
          </div>
        </div>

        {/* 가운데: 제품 이미지 무대 (페이드 + 바닥 반사) */}
        <div className="relative order-2 mt-[8px] grid min-[860px]:static min-[860px]:order-none min-[860px]:mt-0 min-[860px]:col-start-2 min-[860px]:row-start-1">
          {/* 배경 워드마크: 상자가 위아래로 굴러가듯 rotateX 전환 (지나간 제품 90°, 다음 제품 -90°)
              라이트 = 배경과 비슷한 면 색 + 그림자(입체 글씨) / 다크 = 면·그림자 없이 흰 외곽선만
              위치 기준: 모바일은 이미지 무대(relative)라 로봇 바로 뒤, 데스크톱은 무대가 static이라 섹션 전체 가운데 */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 [perspective:1400px]"
          >
            {robotProducts.map((p, i) => (
              <span
                key={p.id}
                className={`absolute inset-0 grid place-items-center whitespace-nowrap text-[13vw] min-[860px]:text-[clamp(72px,12vw,220px)] font-black leading-none tracking-[-.04em] [text-shadow:0_14px_28px_rgb(0_0_0/.11),0_4px_8px_rgb(0_0_0/.06),0_-1px_1px_rgb(255_255_255/.7)] dark:[text-shadow:none] dark:text-transparent dark:[-webkit-text-stroke:1.5px_rgb(255_255_255/.6)] motion-reduce:transition-none ${markClass}`}
                style={{
                  opacity: inView && i === current ? 1 : 0,
                  transformOrigin: "50% 50% -0.42em",
                  // 멈춰 있을 땐 transform 없이 일반 텍스트로 그린다.
                  // rotateX(0)이라도 3D 레이어(비트맵)로 그려져 다크 모드 1px 외곽선이 자글자글해지기 때문.
                  transform:
                    markAngle(i) === 0 ? "none" : `rotateX(${markAngle(i)}deg)`,
                  transition:
                    "transform 1s cubic-bezier(.65,0,.25,1), opacity .5s .25s, color .8s",
                }}
              >
                {p.name.toUpperCase()}
              </span>
            ))}
          </div>
          {robotProducts.map((p, i) => {
            const on = inView && i === current; // 화면 밖에서는 숨겨 두었다가 탭 전환처럼 슬라이드·페이드 인
            return (
              <article
                key={p.id}
                id={`robot-slide-${p.id}`}
                role="tabpanel"
                aria-labelledby={`robot-tab-${p.id}`}
                aria-hidden={i !== current}
                className={`col-start-1 row-start-1 transition-[opacity,visibility] duration-500 ${
                  on ? "visible opacity-100" : "invisible opacity-0"
                }`}
              >
                <div className="grid place-items-center min-[860px]:min-h-[clamp(420px,65vh,612px)]">
                  <div
                    className="relative aspect-[3/4] h-[min(100vw,432px)] transition-transform duration-700 motion-reduce:transition-none min-[860px]:h-[clamp(400px,63vh,594px)]"
                    style={{ transform: on ? "none" : "translateX(40px)" }}
                  >
                    {/* 바닥 반사: 뒤집은 이미지를 흐리게, 아래로 갈수록 투명하게 */}
                    <div className="pointer-events-none absolute left-0 top-[98.8%] h-full w-full -scale-y-100 opacity-[.22] blur-[4px] [mask-image:linear-gradient(to_top,#000,transparent_18%)]">
                      <Image
                        src={p.image}
                        alt=""
                        fill
                        sizes="(min-width: 860px) 450px, 330px"
                        className="object-contain"
                      />
                    </div>
                    {/* 접지 그림자 */}
                    <div className="absolute left-[18%] right-[18%] bottom-[1%] h-[5%] rounded-full bg-[radial-gradient(rgb(0_0_0/.3),transparent_70%)] opacity-[.35]" />
                    <Image
                      src={p.image}
                      alt={`${p.model} 제품 이미지`}
                      fill
                      sizes="(min-width: 860px) 450px, 330px"
                      className="relative z-[1] object-contain"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* 오른쪽: 카테고리 + 헤드라인 + 설명 (줄 전환) */}
        <div className="relative z-[2] order-4 mt-[24px] w-[min(100%,19.5em)] min-[860px]:order-none min-[860px]:col-start-3 min-[860px]:row-start-1 min-[860px]:mt-0 min-[860px]:self-end min-[860px]:justify-self-end">
          {/* 모델명 라벨: 제목(분류)만으로는 실제 제품명이 안 보여서 여기서 보여 준다. 제품 전환 시 함께 바뀜 */}
          <p className="mb-[14px] flex items-center gap-[10px] text-[13px] font-semibold text-main before:h-[2px] before:w-[24px] before:bg-current before:content-['']">
            <MaskLine index={line++} out={copyHidden}>
              {copy.modelName}
            </MaskLine>
          </p>
          <h3 className="text-[21px] font-bold leading-[1.4] tracking-[-.02em] text-normal-text">
            {copy.headline.map((text) => (
              <MaskLine key={text} index={line++} out={copyHidden}>
                {text}
              </MaskLine>
            ))}
          </h3>
          <p className="mt-[10px] text-[14px] leading-[1.7] text-[#3f444c] dark:text-[#c3c8cf]">
            {copy.description.map((text) => (
              <MaskLine key={text} index={line++} out={copyHidden}>
                {text}
              </MaskLine>
            ))}
          </p>
        </div>

        {/* 하단 탭 + 진행 바: 끝까지 차면 다음 제품. 섹션에 마우스·포커스가 있으면 일시정지 */}
        <div
          role="tablist"
          aria-label="로봇 제품 선택"
          onKeyDown={onTabKeyDown}
          className={`relative z-[3] order-3 mt-[32px] flex items-center gap-[8px] min-[860px]:order-none min-[860px]:col-start-1 min-[860px]:row-start-1 min-[860px]:mt-0 min-[860px]:-mb-[6px] min-[860px]:self-end ${fadeIn}`}
          style={{ transitionDelay: inView ? "450ms" : "0ms" }}
        >
          {robotProducts.map((p, i) => {
            const selected = i === current;
            return (
              <button
                key={p.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`robot-tab-${p.id}`}
                aria-controls={`robot-slide-${p.id}`}
                aria-selected={selected}
                // 모든 탭이 Tab 키로 차례대로 포커스되도록 tabIndex를 따로 주지 않는다 (방향키 이동도 함께 지원)
                onClick={() => goTo(i)}
                className={`relative h-[44px] min-w-[110px] cursor-pointer px-[4px] text-left font-semibold transition-colors ${
                  selected
                    ? "text-normal-text"
                    : "text-[#a9aeb6] hover:text-description dark:text-[#5a6069]"
                }`}
              >
                {p.name}
                <span
                  className={`absolute left-[4px] right-[4px] bottom-[6px] h-[2px] bg-[#e6e8ec] dark:bg-[#2a2e35] ${
                    selected ? "" : "opacity-50"
                  }`}
                >
                  {/* 화면 안에서만 진행 바 동작 → 화면 밖에서 자동 전환이 돌지 않고, 다시 들어오면 처음부터 */}
                  {selected && inView && (
                    <span
                      key={current}
                      onAnimationEnd={() => goTo(current + 1)}
                      // animation은 class로 둬야 hover 일시정지(play-state)가 덮어쓸 수 있다 (inline이면 우선순위에 밀림)
                      className="absolute inset-y-0 left-0 w-0 bg-main animate-[progressFill_7000ms_linear_forwards] group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:hidden"
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
