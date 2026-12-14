"use client";

import React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { inquiryHref } from "@/data/inquiry";
import { ROBOTICS_TABS } from "@/data/robotics";

export function InquiryCtaLink({ productId }: { productId?: string }) {
  return (
    <Link
      href={inquiryHref(productId)}
      className="inline-flex min-h-[48px] items-center justify-center gap-[8px] rounded-full bg-main px-[26px] text-[15px] font-bold whitespace-nowrap text-white transition-[filter] hover:brightness-108 min-[860px]:min-h-[52px] min-[860px]:gap-[10px] min-[860px]:text-[16px]"
    >
      도입 문의하기
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden
      >
        <path d="M5 12h14m-6-6 6 6-6 6" />
      </svg>
    </Link>
  );
}

// 지금 보고 있는 탭(?tab=oli)의 제품을 문의 폼에 미리 선택해 둔다. 활용 분야 탭은 제품을 정하지 않는다.
export default function RoboticsInquiryCta() {
  const tab = useSearchParams().get("tab");
  const activeId =
    ROBOTICS_TABS.find((t) => t.id === tab)?.id ?? ROBOTICS_TABS[0].id;
  return <InquiryCtaLink productId={activeId === "use" ? undefined : activeId} />;
}
