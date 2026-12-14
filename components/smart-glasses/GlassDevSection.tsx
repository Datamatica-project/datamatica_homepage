import React from "react";
import { glassDevCards, type GlassId } from "@/data/smartGlasses";
import { Reveal, RevealItem } from "@/components/robotics/Reveal";

// 공통 하단 "맞춤 소프트웨어 개발": 지금 보는 제품에 맞는 카드를 강조하고 나머지는 흐리게 둔다.
// 맞는 카드가 없는 제품(A03 · FoldX86)에서는 섹션 전체를 그리지 않는다.
export default function GlassDevSection({ glassId }: { glassId: GlassId }) {
  const match = glassDevCards.find((c) => c.tabs.includes(glassId));
  if (!match) return null;

  const titleId = `glass-dev-${glassId}`;
  return (
    <section className="mt-[96px] break-keep" aria-labelledby={titleId}>
      <p className="mb-[10px] text-[13px] font-semibold text-main">
        Custom Development
      </p>
      <h3
        id={titleId}
        className="text-[clamp(24px,2.6vw,30px)] leading-[1.3] font-bold tracking-[-.02em] text-normal-text"
      >
        하드웨어 위에 맞춤 소프트웨어를 더합니다.
      </h3>

      <Reveal
        as="div"
        className="mt-[28px] grid divide-y divide-[#e8e8e8] rounded-[20px] border border-[#e8e8e8] bg-white min-[860px]:grid-cols-3 min-[860px]:divide-x min-[860px]:divide-y-0 dark:divide-[#3c3c3e] dark:border-[#3c3c3e] dark:bg-[#282829]"
      >
        {glassDevCards.map((card, i) => {
          const on = card === match;
          return (
            <RevealItem
              as="div"
              key={card.tag}
              index={i}
              className={`px-[26px] py-[28px] ${
                on ? "rounded-[20px] bg-main/6 ring-2 ring-main ring-inset" : ""
              }`}
            >
              {/* 흐림은 안쪽에 둔다: RevealItem의 등장 효과가 opacity를 쓰기 때문 */}
              <div className={on ? "" : "opacity-50"}>
                <p className="mb-[10px] text-[12px] font-bold text-main">
                  {card.tag}
                </p>
                <h4 className="mb-[8px] text-[18px] font-bold text-normal-text">
                  {card.name}
                  {on && (
                    <span className="ml-[8px] inline-block rounded-[10px] bg-main px-[8px] py-[2px] align-[3px] text-[11px] font-semibold text-white">
                      지금 보는 제품
                    </span>
                  )}
                </h4>
                <p className="text-[14px] leading-[1.65] text-description">
                  {card.description}
                </p>
              </div>
            </RevealItem>
          );
        })}
      </Reveal>
    </section>
  );
}
