import type { Metadata } from "next";
import React, { Suspense } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Envelope, Telephone } from "@/components/Icons";
import InquiryForm, {
  InquiryFormFromParams,
} from "@/components/inquiry/InquiryForm";
import { INQUIRY_EMAIL } from "@/data/inquiry";

const DESCRIPTION =
  "DataMatica 로보틱스·스마트 글라스 제품의 도입 문의를 남겨 주세요. 제품 공급부터 맞춤 기능 개발, 시스템 연동까지 함께 검토합니다.";

export const metadata: Metadata = {
  title: "도입 문의",
  description: DESCRIPTION,
  alternates: { canonical: "/inquiry" },
  openGraph: {
    title: "도입 문의 | DataMatica",
    description: DESCRIPTION,
    url: "/inquiry",
  },
};

export default function page() {
  return (
    <main className="bg-[#F6F7F9] dark:bg-[#1c1c1e]">
      <Header
        breadcrumbLabel="도입 문의"
        title="도입 문의"
        description="로보틱스·스마트 글라스 도입부터 맞춤 기능 개발까지 함께 검토합니다."
        watermark="Inquiry"
      />
      <div className="mx-auto grid max-w-[1000px] grid-cols-1 items-start gap-[40px] px-[24px] py-[clamp(48px,6vw,80px)] min-[860px]:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] min-[860px]:gap-[56px]">
        <aside className="break-keep">
          <div className="flex flex-col gap-[18px]">
            <div>
              <div className="flex items-center gap-[8px] text-[14px] text-description">
                <Envelope size={16} />
                이메일 (E-mail)
              </div>
              <a
                href={`mailto:${INQUIRY_EMAIL}`}
                className="mt-[4px] block text-[17px] font-bold text-normal-text hover:underline"
              >
                {INQUIRY_EMAIL}
              </a>
            </div>
            <div>
              <div className="flex items-center gap-[8px] text-[14px] text-description">
                <Telephone size={16} />
                전화번호 (Phone number)
              </div>
              <a
                href="tel:+820316288360"
                className="mt-[4px] block text-[17px] font-bold text-normal-text hover:underline"
              >
                (+82) 031-628-8360
              </a>
            </div>
          </div>
        </aside>

        <Suspense fallback={<InquiryForm />}>
          <InquiryFormFromParams />
        </Suspense>
      </div>
      <Footer />
    </main>
  );
}
