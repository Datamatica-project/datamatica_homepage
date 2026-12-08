import React from "react";

// 홈 제품 섹션(로보틱스·스마트 글라스) 공용 구매 문의 안내. 자세히보기 바로 아래에 둔다.
export const PURCHASE_EMAIL = "support@datamatica.kr";

export default function PurchaseInquiry({
  className = "",
  style,
}: {
  className?: string; // 진입 페이드인 등 섹션에서 넘기는 클래스
  style?: React.CSSProperties;
}) {
  return (
    <p
      className={`mt-[8px] flex items-center gap-[10px] text-[14px] text-description ${className}`}
      style={style}
    >
      구매 문의
      <a
        href={`mailto:${PURCHASE_EMAIL}`}
        className="text-normal-text underline-offset-[3px] transition-colors duration-[250ms] hover:text-main hover:underline focus-visible:text-main"
      >
        {PURCHASE_EMAIL}
      </a>
    </p>
  );
}
