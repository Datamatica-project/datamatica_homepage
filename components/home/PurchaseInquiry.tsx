import React from "react";
import Link from "next/link";
import { INQUIRY_EMAIL, inquiryHref } from "@/data/inquiry";

// 홈 제품 섹션(로보틱스·스마트 글라스) 공용 구매 문의 링크. 자세히보기 바로 아래에 둔다.
// 이메일 주소를 보여 주되, 누르면 메일 앱 대신 도입 문의 폼(/inquiry)으로 이동하고 지금 보고 있는 제품을 미리 선택해 둔다.
export default function PurchaseInquiry({
  productId,
  className = "",
  style,
}: {
  productId: string;
  className?: string; // 진입 페이드인 등 섹션에서 넘기는 클래스
  style?: React.CSSProperties;
}) {
  return (
    <p
      className={`mt-[8px] flex items-center gap-[10px] text-[14px] text-description ${className}`}
      style={style}
    >
      구매 문의
      <Link
        href={inquiryHref(productId)}
        className="text-normal-text underline-offset-[3px] transition-colors duration-[250ms] hover:text-main hover:underline focus-visible:text-main"
      >
        {INQUIRY_EMAIL}
      </Link>
    </p>
  );
}
