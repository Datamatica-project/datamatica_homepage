import React from "react";
import Image from "next/image";

// 탭 상단 인트로 (로보틱스 · 스마트 글라스 공통): 왼쪽 글 · 오른쪽 이미지, 모바일은 이미지가 위로 온다.
// variant: studio = 투명 배경 제품 컷을 무대에 세움(기본) · photo = 실사 사진을 꽉 채움 · wide = 가로로 긴 제품(안경)을 무대 가운데에 둠
export default function PanelIntro({
  category,
  title,
  lead,
  description,
  image,
  imageAlt,
  variant = "studio",
}: {
  category: string;
  title: string;
  lead: string;
  description: string;
  image: string;
  imageAlt: string;
  variant?: "studio" | "photo" | "wide";
}) {
  const sizes = "(min-width: 860px) 430px, 100vw";
  return (
    <div className="grid items-center gap-[28px] min-[860px]:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] min-[860px]:gap-[48px]">
      <div className="break-keep">
        <p className="mb-[12px] flex items-center gap-[10px] text-[13px] font-semibold text-main before:h-[2px] before:w-[24px] before:bg-current before:content-['']">
          {category}
        </p>
        <h2 className="text-[clamp(36px,4.2vw,52px)] leading-[1.1] font-bold tracking-[-.03em] text-normal-text">
          {title}
        </h2>
        <p className="mt-[22px] text-[21px] leading-[1.4] font-bold text-normal-text">
          {lead}
        </p>
        <p className="mt-[14px] text-[16px] leading-[1.75] text-[#3f444c] dark:text-[#c3c8cf]">
          {description}
        </p>
      </div>

      {variant === "photo" ? (
        <div className="relative order-first aspect-4/3 overflow-hidden rounded-[20px] min-[860px]:order-none">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes={sizes}
            className="object-cover"
          />
        </div>
      ) : variant === "wide" ? (
        <div className="relative order-first aspect-4/3 overflow-hidden rounded-[20px] bg-[linear-gradient(180deg,#d3d7dd,#f1f3f5_86%,#f6f7f9)] min-[860px]:order-none dark:bg-[linear-gradient(180deg,#101216,#2b2f36_86%,#1c1c1e)]">
          {/* 바닥 그림자 */}
          <div className="absolute right-[20%] bottom-[10%] left-[20%] h-[4%] rounded-full bg-[radial-gradient(rgb(0_0_0/.3),transparent_70%)]" />
          <div className="absolute inset-x-[8%] top-[14%] bottom-[18%]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes={sizes}
              className="object-contain"
            />
          </div>
        </div>
      ) : (
        <div className="relative order-first aspect-square overflow-hidden rounded-[20px] bg-[linear-gradient(180deg,#d3d7dd,#f1f3f5_86%,#f6f7f9)] min-[860px]:order-none dark:bg-[linear-gradient(180deg,#101216,#2b2f36_86%,#1c1c1e)]">
          {/* 접지 그림자 */}
          <div className="absolute right-[24%] bottom-[3%] left-[24%] h-[4%] rounded-full bg-[radial-gradient(rgb(0_0_0/.3),transparent_70%)]" />
          <div className="absolute inset-x-[8%] top-[6%] bottom-[4%]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes={sizes}
              className="object-contain object-bottom"
            />
          </div>
        </div>
      )}
    </div>
  );
}
