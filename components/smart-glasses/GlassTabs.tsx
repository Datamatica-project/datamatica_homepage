"use client";

import React, { useRef, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "@/components/Icons";
import { GLASS_TABS, type GlassId } from "@/data/smartGlasses";

type Panels = Record<GlassId, React.ReactNode>;

export const GLASS_TABS_ID = "glass-tabs";

// 한 번에 보이는 탭 수: 사업분야 탭과 같다 (모바일 2 · 768px 이상 4)
const DESKTOP_QUERY = "(min-width: 768px)";
const subscribeDesktop = (onChange: () => void) => {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const useVisibleCount = () =>
  useSyncExternalStore(
    subscribeDesktop,
    () => (window.matchMedia(DESKTOP_QUERY).matches ? 4 : 2),
    () => 4 // 서버 HTML은 데스크톱 기준
  );

const TOTAL = GLASS_TABS.length;
const maxOffset = (visible: number) => Math.max(0, TOTAL - visible);

// 선택된 탭(index)이 보이는 범위 [offset, offset + visible) 안에 들어오도록 offset을 옮긴다
const offsetToShow = (index: number, offset: number, visible: number) => {
  const clamped = Math.min(offset, maxOffset(visible));
  if (index < clamped) return index;
  if (index >= clamped + visible) return index - visible + 1;
  return clamped;
};

const selectTab = (id: GlassId, replace = false) => {
  // Next가 pushState/replaceState를 감지해 useSearchParams를 갱신하므로 서버 요청 없이 바로 바뀐다
  window.history[replace ? "replaceState" : "pushState"](null, "", `?tab=${id}`);
};

// 탭 상태는 주소(?tab=ar40c)가 유일한 기준이다 (로보틱스 탭과 같은 방식).
export default function GlassTabs({ panels }: { panels: Panels }) {
  const tab = useSearchParams().get("tab");
  const activeId = GLASS_TABS.find((t) => t.id === tab)?.id ?? GLASS_TABS[0].id;
  return <GlassTabsView activeId={activeId} panels={panels} />;
}

// 주소를 모르는 정적 HTML 단계(Suspense fallback)에서도 쓰려고 화면만 분리했다.
export function GlassTabsView({
  activeId,
  panels,
}: {
  activeId: GlassId;
  panels: Panels;
}) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const visible = useVisibleCount();
  const activeIndex = GLASS_TABS.findIndex((t) => t.id === activeId);
  const [offset, setOffset] = useState(() =>
    offsetToShow(activeIndex, 0, visible)
  );

  // 선택 탭이나 보이는 탭 수가 바뀌면, 선택 탭이 화면 밖에 있지 않게 offset을 맞춘다.
  // (?tab=foldx86로 바로 들어온 경우 등) 렌더 중에 이전 값과 비교해 바로 고친다 — effect를 쓰지 않는 React 권장 방식
  const syncKey = `${activeId}:${visible}`;
  const [prevSyncKey, setPrevSyncKey] = useState(syncKey);
  if (prevSyncKey !== syncKey) {
    setPrevSyncKey(syncKey);
    setOffset((prev) => offsetToShow(activeIndex, prev, visible));
  }

  const current = Math.min(offset, maxOffset(visible));
  const canPrev = current > 0;
  const canNext = current + visible < TOTAL;

  // 1개는 겹쳐 보이게 두고 나머지(visible - 1)개를 새로 보여 준다 (사업분야 탭과 같음)
  const slide = (dir: -1 | 1) => {
    const step = Math.max(1, visible - 1);
    setOffset(Math.min(maxOffset(visible), Math.max(0, current + dir * step)));
  };

  const onTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    const last = TOTAL - 1;
    const next = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    selectTab(GLASS_TABS[next].id, true); // 방향키로 훑을 때는 방문 기록을 쌓지 않는다
    // 화면 밖 탭에 포커스가 가도 브라우저가 막대를 직접 스크롤하지 않게 한다 (위치는 offset이 맞춘다)
    tabRefs.current[next]?.focus({ preventScroll: true });
  };

  const arrowClass =
    "flex h-[44px] w-[28px] shrink-0 cursor-pointer items-center justify-center text-black dark:text-white";

  return (
    <>
      <div
        id={GLASS_TABS_ID}
        className="flex scroll-mt-[88px] items-center gap-[4px]"
      >
        {canPrev && (
          <button
            type="button"
            onClick={() => slide(-1)}
            className={arrowClass}
            aria-label="이전 제품 탭"
          >
            <ChevronLeft size={20} />
          </button>
        )}

        <div
          className="min-w-0 flex-1 overflow-hidden border-b border-[#e0e0e0] dark:border-[#363638]"
          // overflow-hidden이어도 포커스 이동 등으로 scrollLeft가 생기면 translateX와 겹쳐 탭이 어긋난다 → 항상 0으로 되돌림
          onScroll={(e) => {
            e.currentTarget.scrollLeft = 0;
          }}
        >
          <div
            role="tablist"
            aria-label="스마트 글라스 제품"
            className="flex transition-transform duration-400 ease-out motion-reduce:transition-none"
            style={{
              width: `${(TOTAL / visible) * 100}%`,
              transform: `translateX(-${(current / TOTAL) * 100}%)`,
            }}
          >
            {GLASS_TABS.map((t, i) => {
              const selected = t.id === activeId;
              return (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`glass-tab-${t.id}`}
                  aria-controls={`glass-panel-${t.id}`}
                  aria-selected={selected}
                  // 모든 탭이 Tab 키로 차례대로 포커스되도록 tabIndex를 따로 주지 않는다 (방향키 이동도 함께 지원)
                  onClick={() => {
                    if (!selected) selectTab(t.id);
                  }}
                  onKeyDown={(e) => onTabKeyDown(e, i)}
                  // Tab 키로 화면 밖 탭에 포커스가 오면 그 탭이 보이게 막대를 옮긴다
                  onFocus={() => setOffset(offsetToShow(i, current, visible))}
                  style={{ width: `${100 / TOTAL}%` }}
                  className={`-mb-px cursor-pointer truncate border-b-[3px] px-[8px] pt-[18px] pb-[16px] text-center text-[15px] transition-colors md:text-[16px] ${
                    selected
                      ? "border-main font-bold text-normal-text"
                      : "border-transparent font-medium text-description hover:text-normal-text"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {canNext && (
          <button
            type="button"
            onClick={() => slide(1)}
            className={arrowClass}
            aria-label="다음 제품 탭"
          >
            <ChevronRight size={20} />
          </button>
        )}
      </div>

      {/* 숨긴 패널도 HTML에는 남겨 둔다 (검색 노출, aria-controls 대상) */}
      {GLASS_TABS.map((t) => (
        <section
          key={t.id}
          role="tabpanel"
          id={`glass-panel-${t.id}`}
          aria-labelledby={`glass-tab-${t.id}`}
          hidden={t.id !== activeId}
          className="animate-[panelIn_450ms_ease-out] pt-[clamp(48px,6vw,72px)] motion-reduce:animate-none"
        >
          {panels[t.id]}
        </section>
      ))}
    </>
  );
}

// 패널 안에서 다른 탭으로 넘어가는 링크 (AR 글라스 → FoldX86 카드).
// 주소만 바꾸고 탭 막대 위치로 올려 준다. JS가 없으면 href로 그대로 이동한다.
export function GlassTabLink({
  tab,
  className,
  children,
}: {
  tab: GlassId;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={`?tab=${tab}`}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // 새 탭 열기는 그대로 둔다
        e.preventDefault();
        selectTab(tab);
        const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)")
          .matches;
        document
          .getElementById(GLASS_TABS_ID)
          ?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
      }}
    >
      {children}
    </a>
  );
}
