import React from "react";
import type { ProductFeature } from "@/data/product";
import { CountUp, Reveal, RevealItem } from "./Reveal";

// 글자(카메라 · 골전도 등)는 숫자보다 폭이 넓어 보여서 조금 작게 쓴다. 범위·소수(0–600, 32.6)는 숫자 크기 그대로.
const isWord = (value: ProductFeature["value"]) =>
  typeof value === "string" && /[A-Za-z가-힣]/.test(value);

// 큰 숫자형 특징 4칸 (로보틱스 · 스마트 글라스 공용)
export default function FeatureGrid({
  features,
}: {
  features: ProductFeature[];
}) {
  return (
    <Reveal className="mt-[56px] grid list-none grid-cols-2 gap-[24px] min-[860px]:grid-cols-4">
      {features.map((f, i) => (
        <RevealItem
          key={f.title}
          index={i}
          className="relative pt-[20px] break-keep"
        >
          {/* 윗선: 등장할 때 왼쪽에서 오른쪽으로 그어지고, 마우스를 올리면 진해진다 */}
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#e6e8ec] transition-[scale,background-color] duration-700 group-hover/item:bg-normal-text group-data-[seen=true]/item:scale-x-100 motion-reduce:scale-x-100 motion-reduce:transition-none dark:bg-[#363638] dark:group-hover/item:bg-normal-text"
          />
          <p
            className={`flex items-baseline gap-[4px] leading-none font-bold tracking-[-.03em] text-normal-text ${
              isWord(f.value)
                ? "text-[clamp(28px,2.8vw,36px)]"
                : "text-[clamp(34px,3.4vw,44px)]"
            }`}
          >
            {typeof f.value === "number" ? (
              <CountUp to={f.value} delay={150 + i * 100} />
            ) : (
              f.value
            )}
            {f.unit && (
              <span className="text-[15px] font-semibold tracking-normal text-description">
                {f.unit}
              </span>
            )}
          </p>
          <h3 className="mt-[14px] mb-[4px] text-[16px] font-bold text-normal-text">
            {f.title}
          </h3>
          <p className="text-[14px] leading-[1.6] text-description">
            {f.description}
          </p>
        </RevealItem>
      ))}
    </Reveal>
  );
}
