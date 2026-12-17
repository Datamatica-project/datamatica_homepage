"use client";

import React, { useRef, useState } from "react";
import type { ChapterIcon, SceneVideo } from "@/data/robotics";

// 현장 시나리오: 영상 + 현재 장면 띠 + 챕터 카드.
// 카드를 누르면 그 구간으로 이동해 재생하고, 재생 위치에 따라 띠와 현재 카드가 함께 바뀐다.
export default function VideoChapters({
  video: { src, poster, chapters },
}: {
  video: SceneVideo;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // 현재 시각이 들어 있는 마지막 챕터. 이동 직후 소수점 오차를 감안해 0.25초 여유를 둔다.
  // 재생 전에는 0초 → 첫 챕터가 현재 챕터로 보인다.
  const activeIndex = Math.max(
    0,
    chapters.findLastIndex((c) => c.start <= time + 0.25)
  );
  const current = chapters[activeIndex];
  // 챕터 끝 = 다음 챕터 시작. 마지막 챕터는 영상 길이(메타데이터를 읽기 전에는 0)
  const chapterEnd = (i: number) => chapters[i + 1]?.start ?? duration;
  const currentEnd = chapterEnd(activeIndex);

  const play = (at?: number) => {
    const el = videoRef.current;
    if (!el) return;
    if (at !== undefined) {
      el.currentTime = at;
      setTime(at);
    }
    // 모바일은 카드 목록이 길어 영상이 화면 밖에 있을 수 있다 → 영상 위치로 스크롤
    const frame = frameRef.current;
    if (
      at !== undefined &&
      frame &&
      window.matchMedia("(max-width: 859px)").matches
    ) {
      const { top, bottom } = frame.getBoundingClientRect();
      if (top < MOBILE_GNB_HEIGHT || bottom > window.innerHeight) {
        const reduce = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        frame.scrollIntoView({
          behavior: reduce ? "auto" : "smooth",
          block: "start",
        });
      }
    }
    // 브라우저가 재생을 막아도(절전 모드 등) 화면이 깨지지 않게 오류는 무시한다
    el.play().catch(() => {});
  };

  return (
    <div>
      {/* scroll-mt: 스크롤로 이동할 때 고정 GNB 아래에 멈추도록 */}
      <div
        ref={frameRef}
        className="relative aspect-video scroll-mt-[72px] overflow-hidden rounded-[20px] bg-[#0d0f12]"
      >
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          preload="metadata"
          playsInline
          controls={started}
          onPlay={() => setStarted(true)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          className="absolute inset-0 size-full object-contain"
        />

        {!started && (
          <button
            type="button"
            aria-label="영상 재생"
            onClick={() => play()}
            className="group/play absolute inset-0 grid cursor-pointer place-items-center bg-linear-to-b from-transparent from-55% to-black/55 text-white"
          >
            <span className="grid size-[64px] place-items-center rounded-full border border-white/50 bg-white/20 backdrop-blur-[6px] transition-transform duration-200 group-hover/play:scale-106 min-[860px]:size-[76px]">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>

      {/* 현재 장면 띠. 모바일: 번호·제목·구간 한 줄 + 설명 / 860px 이상: 모두 한 줄 */}
      <div
        aria-live="polite"
        className="mt-[12px] flex flex-wrap items-center gap-x-[10px] gap-y-[6px] rounded-[16px] bg-white px-[18px] py-[14px] break-keep dark:bg-[#282829] min-[860px]:flex-nowrap min-[860px]:px-[20px]"
      >
        <span className="shrink-0 rounded-full bg-main px-[10px] py-[2px] text-[12px] font-bold text-white tabular-nums">
          {pad(activeIndex + 1)} / {pad(chapters.length)}
        </span>
        <span className="shrink-0 text-[16px] font-bold text-normal-text min-[860px]:text-[15px]">
          {current.name}
        </span>
        <span className="ml-auto shrink-0 text-[13px] text-description tabular-nums min-[860px]:order-last">
          {formatTime(current.start)}
          {currentEnd > 0 && ` – ${formatTime(currentEnd)}`}
        </span>
        <span className="basis-full text-[14px] text-description min-[860px]:basis-auto min-[860px]:border-l min-[860px]:border-[#e2e2e2] min-[860px]:pl-[12px] dark:min-[860px]:border-[#3c3c3e]">
          {current.description}
        </span>
      </div>

      {/* 모바일: 카드 하나 안의 구분선 목록 / 860px 이상: 5칸 카드 */}
      <ol className="mt-[12px] list-none divide-y divide-[#efefef] overflow-hidden rounded-[16px] bg-white dark:divide-[#3a3a3c] dark:bg-[#282829] min-[860px]:grid min-[860px]:grid-cols-5 min-[860px]:gap-[8px] min-[860px]:divide-y-0 min-[860px]:overflow-visible min-[860px]:rounded-none min-[860px]:bg-transparent dark:min-[860px]:bg-transparent">
        {chapters.map((c, i) => {
          const active = i === activeIndex;
          const end = chapterEnd(i);
          // 진행 막대는 실제로 재생을 시작한 뒤에만 보인다
          const progress =
            started && active && end > c.start
              ? Math.min(1, (time - c.start) / (end - c.start))
              : 0;
          return (
            <li key={c.start}>
              <button
                type="button"
                aria-current={active ? "step" : undefined}
                aria-label={`${c.name} 구간 재생 (${formatTime(c.start)})`}
                onClick={() => play(c.start)}
                className={`relative grid h-full w-full cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-x-[14px] px-[18px] py-[15px] text-left break-keep transition-colors min-[860px]:grid-cols-[1fr_auto] min-[860px]:items-start min-[860px]:overflow-hidden min-[860px]:rounded-[16px] min-[860px]:border min-[860px]:bg-white min-[860px]:px-[16px] min-[860px]:pt-[14px] min-[860px]:pb-[16px] dark:min-[860px]:bg-[#282829] ${
                  active
                    ? "bg-main/6 dark:bg-main/12 min-[860px]:border-normal-text"
                    : "hover:bg-black/2 min-[860px]:border-transparent min-[860px]:hover:border-[#d6d6d6] dark:hover:bg-white/3 dark:min-[860px]:hover:border-[#4a4a4c]"
                }`}
              >
                <span className={active ? "text-main" : "text-description"}>
                  <ChapterIconSvg icon={c.icon} />
                </span>
                <span className="text-[15px] font-bold text-normal-text min-[860px]:col-span-2 min-[860px]:row-start-2 min-[860px]:mt-[10px]">
                  {c.name}
                </span>
                <span
                  className={`text-[13px] tabular-nums min-[860px]:col-start-2 min-[860px]:row-start-1 min-[860px]:text-[12px] ${active ? "text-main" : "text-description"}`}
                >
                  {formatTime(c.start)}
                </span>
                {progress > 0 && (
                  <span
                    aria-hidden
                    className="absolute bottom-0 left-0 h-[3px] bg-main"
                    style={{ width: `${progress * 100}%` }}
                  />
                )}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// 모바일 고정 GNB 높이(여유 포함). 영상 윗부분이 이보다 위에 있으면 가려진 것으로 본다.
const MOBILE_GNB_HEIGHT = 60;

const pad = (n: number) => String(n).padStart(2, "0");

function formatTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${pad(m)}:${pad(s)}`;
}

// 선 아이콘 (lucide 아이콘 모양 참고, 24×24)
const ICON_PATHS: Record<ChapterIcon, string[]> = {
  patrol: [
    "M6 16a3 3 0 1 1 0 6 3 3 0 0 1 0-6z",
    "M18 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6z",
    "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",
  ],
  inspection: [
    "M3 7V5a2 2 0 0 1 2-2h2",
    "M17 3h2a2 2 0 0 1 2 2v2",
    "M21 17v2a2 2 0 0 1-2 2h-2",
    "M7 21H5a2 2 0 0 1-2-2v-2",
    "M12 11a1 1 0 1 1 0 2 1 1 0 0 1 0-2z",
    "M18.94 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.88 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.88 0",
  ],
  manipulation: [
    "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
  ],
  mobility: [
    "M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z",
    "M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z",
    "M16 17h4",
    "M4 13h4",
  ],
  charging: [
    "M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2",
    "M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1",
    "m11 7-3 5h4l-3 5",
    "M22 11v2",
  ],
};

function ChapterIconSvg({ icon }: { icon: ChapterIcon }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {ICON_PATHS[icon].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
