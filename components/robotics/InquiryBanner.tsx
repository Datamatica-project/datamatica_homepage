import React from "react";
import { INQUIRY_EMAIL } from "@/data/inquiry";

// 상세 페이지 끝 도입 문의 배너 (로보틱스 · 스마트 글라스 공용).
// cta에는 /inquiry로 가는 버튼(InquiryCtaLink 등)을 넘긴다.
export default function InquiryBanner({
  title,
  text,
  cta,
}: {
  title: string;
  text: string;
  cta: React.ReactNode;
}) {
  return (
    <aside
      aria-label="도입 문의"
      className="my-[clamp(64px,8vw,96px)] flex flex-col gap-[20px] rounded-[20px] border border-[#e8e8e8] bg-white p-[24px] break-keep min-[860px]:flex-row min-[860px]:items-center min-[860px]:justify-between min-[860px]:rounded-[24px] min-[860px]:px-[40px] min-[860px]:py-[36px] dark:border-[#3c3c3e] dark:bg-[#282829]"
    >
      <div>
        <h2 className="text-[20px] leading-[1.4] font-bold text-balance text-normal-text min-[860px]:text-[24px] min-[860px]:leading-[1.35]">
          {title}
        </h2>
        <p className="mt-[8px] text-[14px] leading-[1.6] text-description min-[860px]:text-[15px]">
          {text}
          {/* 모바일은 이메일을 다음 줄로 내리고, 데스크톱은 가운뎃점으로 이어 쓴다 */}
          <span className="hidden min-[860px]:inline"> · </span>
          <span className="block min-[860px]:inline">{INQUIRY_EMAIL}</span>
        </p>
      </div>
      {cta}
    </aside>
  );
}
