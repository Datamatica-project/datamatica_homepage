"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  INQUIRY_LIMITS,
  INQUIRY_PRODUCT_GROUPS,
  INQUIRY_TIMELINES,
  findInquiryProduct,
} from "@/data/inquiry";

const INPUT =
  "w-full border border-[#E5E5E5] bg-transparent px-[16px] py-[10px] text-[14px] text-normal-text outline-none transition-colors placeholder:text-[#9EA2A2] focus:border-main dark:border-[#323234] dark:placeholder:text-[#555555]";

function Label({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-[6px] block text-[14px] font-medium text-normal-text"
    >
      {children}
      {required && <span className="text-main"> *</span>}
    </label>
  );
}

type Status = "idle" | "submitting" | "done";

// ?product= 값은 브라우저에서만 알 수 있어, 정적 HTML(Suspense fallback)에는 선택 없는 폼을 담는다
export function InquiryFormFromParams() {
  const productId = useSearchParams().get("product");
  const initialProduct = findInquiryProduct(productId)?.id;
  return <InquiryForm key={initialProduct} initialProduct={initialProduct} />;
}

export default function InquiryForm({
  initialProduct,
}: {
  initialProduct?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setError(null);

    const data = new FormData(e.currentTarget);
    const text = (key: string) => String(data.get(key) ?? "");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product: text("product"),
          company: text("company"),
          name: text("name"),
          email: text("email"),
          phone: text("phone"),
          quantity: text("quantity"),
          timeline: text("timeline"),
          message: text("message"),
          agree: data.get("agree") === "on",
          website: text("website"),
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error);
      }
      setStatus("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(
        (err instanceof Error && err.message) ||
          "전송에 실패했습니다. 잠시 후 다시 시도해주세요."
      );
      setStatus("idle");
    }
  };

  const card =
    "w-full rounded-[10px] border border-[#e5e5e5] bg-white px-[20px] py-[28px] shadow-[0_2px_12px_rgba(0,0,0,0.04)] md:px-[33px] md:py-[40px] dark:border-[#323234] dark:bg-[#252527] dark:shadow-[0_2px_12px_rgba(0,0,0,0.3)]";

  if (status === "done") {
    return (
      <div className={`${card} text-center`} role="status">
        <p className="text-[20px] font-bold text-normal-text md:text-[24px]">
          도입 문의가 접수되었습니다.
        </p>
        <p className="mt-[10px] text-[14px] leading-[1.7] text-description md:text-[15px]">
          남겨 주신 이메일로 담당자가 연락드리겠습니다.
        </p>
        <div className="mt-[28px] flex flex-wrap justify-center gap-[12px]">
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="cursor-pointer rounded-full border border-[#e0e0e0] px-[22px] py-[12px] text-[14px] font-medium text-normal-text transition-colors hover:border-main hover:text-main dark:border-[#3c3c3e]"
          >
            다른 문의 작성
          </button>
          <Link
            href="/"
            className="rounded-full bg-main px-[22px] py-[12px] text-[14px] font-bold text-white transition-[filter] hover:brightness-108"
          >
            홈으로
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={card}>
      <div className="grid grid-cols-1 gap-x-[16px] gap-y-[20px] md:grid-cols-2">
        <div className="md:col-span-2">
          <Label htmlFor="inquiry-product" required>
            관심 제품
          </Label>
          <select
            id="inquiry-product"
            name="product"
            required
            defaultValue={initialProduct ?? ""}
            className={`${INPUT} cursor-pointer dark:[&>*]:bg-[#252527]`}
          >
            <option value="" disabled>
              제품을 선택해주세요
            </option>
            {INQUIRY_PRODUCT_GROUPS.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.options.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="inquiry-company" required>
            회사/기관명
          </Label>
          <input
            id="inquiry-company"
            name="company"
            required
            maxLength={INQUIRY_LIMITS.company}
            autoComplete="organization"
            placeholder="(주)데이터메티카"
            className={INPUT}
          />
        </div>
        <div>
          <Label htmlFor="inquiry-name" required>
            이름
          </Label>
          <input
            id="inquiry-name"
            name="name"
            required
            maxLength={INQUIRY_LIMITS.name}
            autoComplete="name"
            placeholder="홍길동"
            className={INPUT}
          />
        </div>

        <div>
          <Label htmlFor="inquiry-email" required>
            이메일
          </Label>
          <input
            id="inquiry-email"
            name="email"
            type="email"
            required
            maxLength={INQUIRY_LIMITS.email}
            autoComplete="email"
            placeholder="sample123@company.com"
            className={INPUT}
          />
        </div>
        <div>
          <Label htmlFor="inquiry-phone">연락처</Label>
          <input
            id="inquiry-phone"
            name="phone"
            type="tel"
            maxLength={INQUIRY_LIMITS.phone}
            autoComplete="tel"
            placeholder="010-0000-0000"
            className={INPUT}
          />
        </div>

        <div>
          <Label htmlFor="inquiry-quantity">도입 예정 수량</Label>
          <input
            id="inquiry-quantity"
            name="quantity"
            maxLength={INQUIRY_LIMITS.quantity}
            placeholder="예: 2대, 10~20개"
            className={INPUT}
          />
        </div>
        <div>
          <Label htmlFor="inquiry-timeline">도입 희망 시기</Label>
          <select
            id="inquiry-timeline"
            name="timeline"
            defaultValue=""
            className={`${INPUT} cursor-pointer dark:[&>*]:bg-[#252527]`}
          >
            <option value="">선택 안 함</option>
            {INQUIRY_TIMELINES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <Label htmlFor="inquiry-message" required>
            문의 내용
          </Label>
          <textarea
            id="inquiry-message"
            name="message"
            rows={6}
            required
            maxLength={INQUIRY_LIMITS.message}
            placeholder="도입 목적, 사용 환경, 필요한 기능 등을 적어 주시면 더 정확하게 안내드릴 수 있습니다."
            className={`${INPUT} resize-none`}
          />
        </div>
      </div>

      {/* 봇 차단용 허니팟: 사람에게는 보이지 않고, 채워져 있으면 서버가 메일을 보내지 않는다 */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-px w-px opacity-0"
      />

      <div className="mt-[24px] rounded-[8px] bg-[#F6F7F9] px-[16px] py-[14px] text-[13px] leading-[1.7] text-description dark:bg-[#1f1f21]">
        <p className="font-medium text-normal-text">개인정보 수집·이용 안내</p>
        <p className="mt-[4px]">
          · 수집 항목: 이름, 회사/기관명, 이메일, 연락처
          <br />· 이용 목적: 도입 문의 확인 및 답변
          <br />· 보유 기간: 문의 처리 완료 후 1년
        </p>
        <label className="mt-[10px] flex cursor-pointer items-center gap-[8px] text-[14px] text-normal-text">
          <input
            type="checkbox"
            name="agree"
            required
            className="h-[16px] w-[16px] cursor-pointer accent-main"
          />
          개인정보 수집·이용에 동의합니다.
          <span className="text-main">*</span>
        </label>
      </div>

      {error && (
        <p role="alert" className="mt-[16px] text-center text-[14px] text-main">
          {error}
        </p>
      )}

      <div className="mt-[24px] flex justify-center">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="cursor-pointer rounded-[10px] bg-main px-[36px] py-[16px] text-[16px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {status === "submitting" ? "전송 중..." : "도입 문의 보내기"}
        </button>
      </div>
    </form>
  );
}
