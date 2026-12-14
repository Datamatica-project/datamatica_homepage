"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { RobotScene } from "@/data/robotics";

// 현장 시나리오: 장면 버튼으로 큰 화면을 바꾼다. video가 있으면 재생 버튼이 나타난다.
export default function SceneGallery({
  scenes,
  video,
}: {
  scenes: RobotScene[];
  video?: string;
}) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);

  const showScene = (i: number) => {
    setCurrent(i);
    setPlaying(false);
  };

  return (
    <div className="flex flex-col">
      <div className="overflow-hidden rounded-[20px] bg-white dark:bg-[#282829]">
        <div className="relative aspect-video bg-[#0d0f12]">
          {scenes.map((s, i) => (
            <Image
              key={s.name}
              src={s.image}
              alt={`${s.name} 장면`}
              aria-hidden={i !== current}
              fill
              sizes="(min-width: 1000px) 952px, 100vw"
              className={`object-cover transition-opacity duration-[450ms] ${
                i === current ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}

          {video && !playing && (
            <button
              type="button"
              aria-label="영상 재생"
              onClick={() => setPlaying(true)}
              className="group/play absolute inset-0 grid cursor-pointer place-items-center bg-linear-to-b from-transparent from-55% to-black/55 text-white"
            >
              <span className="grid size-[76px] place-items-center rounded-full border border-white/50 bg-white/20 backdrop-blur-[6px] transition-transform duration-200 group-hover/play:scale-106">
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
          {video && playing && (
            <video
              src={video}
              controls
              autoPlay
              playsInline
              className="absolute inset-0 size-full bg-black object-contain"
            />
          )}
        </div>
        {/* 모바일 전용 설명: 위쪽 형태 카드와 같은 모양으로 영상과 한 카드에 묶는다 */}
        <div className="px-[18px] pt-[14px] pb-[18px] break-keep min-[860px]:hidden">
          <p className="text-[16px] font-bold text-normal-text">
            {scenes[current].name}
          </p>
          <p className="text-[14px] text-description">
            {scenes[current].description}
          </p>
        </div>
      </div>

      {/* 모바일: 한 줄 밑줄 탭(order-first로 카드 위) → 영상 + 설명 카드 / 860px 이상: 설명이 든 카드 4개 */}
      <ol className="order-first mb-[16px] grid list-none grid-cols-4 min-[860px]:order-none min-[860px]:mt-[12px] min-[860px]:mb-0 min-[860px]:gap-[8px]">
        {scenes.map((s, i) => {
          const selected = i === current && !playing;
          return (
            <li key={s.name}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => showScene(i)}
                className={`h-full min-h-[44px] w-full cursor-pointer border-b-2 text-center break-keep transition-colors min-[860px]:min-h-[64px] min-[860px]:rounded-[14px] min-[860px]:border min-[860px]:bg-white min-[860px]:px-[14px] min-[860px]:py-[12px] min-[860px]:text-left min-[860px]:dark:bg-[#282829] ${
                  selected
                    ? "border-main text-normal-text min-[860px]:border-normal-text"
                    : "border-[#e8e8e8] text-description hover:text-normal-text dark:border-[#3c3c3e]"
                }`}
              >
                <span className="block text-[13px] font-bold min-[860px]:hidden">
                  {s.shortName ?? s.name}
                </span>
                <span className="hidden text-[15px] font-bold min-[860px]:block">
                  {s.name}
                </span>
                <span className="hidden text-[12px] min-[860px]:block">
                  {s.description}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
