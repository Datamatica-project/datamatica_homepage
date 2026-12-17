"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

// 홈 제품 섹션(OurRobotics, OurSmartGlasses) 공용: 줄 마스크 전환 + 화면 진입 감지

// 줄 전환 속도. 섹션마다 다르게 줄 수 있다 (기본값 = 로봇 섹션).
export type LineTiming = {
  lineMs: number; // 문구 한 줄이 내려가고 올라오는 시간
  staggerMs: number; // 줄마다 늦게 움직이는 간격
};
export const DEFAULT_LINE_TIMING: LineTiming = { lineMs: 420, staggerMs: 55 };

// 줄 마스크: 안쪽 span을 아래로 내렸다가(out) 새 글로 다시 올린다.
export function MaskLine({
  children,
  index,
  out,
  timing = DEFAULT_LINE_TIMING,
}: {
  children: React.ReactNode;
  index: number;
  out: boolean;
  timing?: LineTiming;
}) {
  return (
    <span className="block overflow-hidden py-[.08em] -my-[.08em]">
      <span
        className="block transition-transform ease-[cubic-bezier(.7,0,.3,1)] motion-reduce:transition-none"
        style={{
          transitionDuration: `${timing.lineMs}ms`,
          transitionDelay: `${index * timing.staggerMs}ms`,
          transform: out ? "translateY(115%)" : "translateY(0)",
        }}
      >
        {children}
      </span>
    </span>
  );
}

// 제품 전환: current는 이미지·탭 기준, shown은 실제로 화면에 쓰인 문구.
// 문구 내림 → (마지막 줄까지 내려간 뒤) 교체 → 다시 올림. 연타해도 마지막 선택만 반영된다.
// maxLines: 섹션에서 MaskLine으로 움직이는 줄 수 (마지막 줄 지연까지 기다리기 위해)
// timing: 이 섹션의 MaskLine에 넘기는 값과 같아야 내려간 뒤에 정확히 교체된다.
export function useLineSwap(
  total: number,
  maxLines: number,
  timing: LineTiming = DEFAULT_LINE_TIMING
) {
  const [current, setCurrent] = useState(0);
  const [shown, setShown] = useState(0);
  const [copyOut, setCopyOut] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const outMs = timing.lineMs + timing.staggerMs * maxLines;

  const clearTimers = useCallback(() => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    timeoutRef.current = null;
    rafRef.current = null;
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const goTo = useCallback(
    (idx: number) => {
      const next = ((idx % total) + total) % total;
      if (next === current) return;
      setCurrent(next);
      clearTimers();
      setCopyOut(true);
      timeoutRef.current = window.setTimeout(() => {
        setShown(next); // 아래로 내려간 상태에서 글만 교체
        // 교체된 위치가 그려진 다음 프레임에 올라오도록 두 프레임 뒤에 해제
        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = requestAnimationFrame(() => setCopyOut(false));
        });
      }, outMs);
    },
    [current, total, outMs, clearTimers]
  );

  return { current, shown, copyOut, goTo };
}

// 등장 효과: 요소가 화면에 들어오면 true, 나가면 false.
// Our Business 이하 섹션(SectionTitle 등)과 같이 다시 스크롤해 올 때마다 등장 애니메이션이 재생된다.
export function useInView<T extends Element>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold } // 기본값은 SectionTitle과 같은 기준
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
}
