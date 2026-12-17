"use client";

import React, { useRef } from "react";
import { useSearchParams } from "next/navigation";
import { ROBOTICS_TABS, type RoboticsTabId } from "@/data/robotics";

type Panels = Record<RoboticsTabId, React.ReactNode>;

// 탭 상태는 주소(?tab=oli)가 유일한 기준이다. useState로 복사해 두지 않아야
// 뒤로 가기, GNB 링크, 새로고침, 링크 공유가 모두 같은 탭을 보여 준다.
export default function RoboticsTabs({ panels }: { panels: Panels }) {
  const tab = useSearchParams().get("tab");
  const activeId =
    ROBOTICS_TABS.find((t) => t.id === tab)?.id ?? ROBOTICS_TABS[0].id;
  return <RoboticsTabsView activeId={activeId} panels={panels} />;
}

// 주소를 모르는 정적 HTML 단계(Suspense fallback)에서도 쓰려고 화면만 분리했다.
export function RoboticsTabsView({
  activeId,
  panels,
}: {
  activeId: RoboticsTabId;
  panels: Panels;
}) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Next가 pushState/replaceState를 감지해 useSearchParams를 갱신하므로 서버 요청 없이 바로 바뀐다.
  const onTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    const last = ROBOTICS_TABS.length - 1;
    const next = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    // 방향키로 훑을 때는 방문 기록을 쌓지 않는다
    window.history.replaceState(null, "", `?tab=${ROBOTICS_TABS[next].id}`);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      <div
        role="tablist"
        aria-label="로보틱스 분야"
        className="grid grid-cols-3 border-b border-[#e0e0e0] dark:border-[#363638]"
      >
        {ROBOTICS_TABS.map((t, i) => {
          const selected = t.id === activeId;
          return (
            <button
              key={t.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`robotics-tab-${t.id}`}
              aria-controls={`robotics-panel-${t.id}`}
              aria-selected={selected}
              // 모든 탭이 Tab 키로 차례대로 포커스되도록 tabIndex를 따로 주지 않는다 (방향키 이동도 함께 지원)
              onClick={() => {
                if (!selected)
                  window.history.pushState(null, "", `?tab=${t.id}`);
              }}
              onKeyDown={(e) => onTabKeyDown(e, i)}
              className={`-mb-px cursor-pointer border-b-2 px-[8px] pt-[18px] pb-[16px] text-center text-[15px] transition-colors min-[860px]:text-[16px] ${
                selected
                  ? "border-main font-bold text-normal-text"
                  : "border-transparent text-description hover:text-normal-text"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* 숨긴 패널도 HTML에는 남겨 둔다 (검색 노출, aria-controls 대상) */}
      {ROBOTICS_TABS.map((t) => (
        <section
          key={t.id}
          role="tabpanel"
          id={`robotics-panel-${t.id}`}
          aria-labelledby={`robotics-tab-${t.id}`}
          hidden={t.id !== activeId}
          className="animate-[panelIn_450ms_ease-out] pt-[clamp(48px,6vw,72px)] motion-reduce:animate-none"
        >
          {panels[t.id]}
        </section>
      ))}
    </>
  );
}
