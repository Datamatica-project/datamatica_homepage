"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { glassProducts, robotProducts, skillData } from "@/data";
import {
  ArrowRightCircle,
  ChevronLeft,
  ChevronRight,
} from "@/components/Icons";

const FALLBACK_IMAGE = "/header/datamatica_logo.png";

const VISIBLE_COUNT_MOBILE = 2;
const VISIBLE_COUNT_DESKTOP = 4;

function ProjectCard({
  title,
  description,
  image,
  imagePosition,
  href,
}: {
  title: string;
  description: string;
  image: string;
  imagePosition?: string;
  href: string;
}) {
  const [src, setSrc] = useState(image || FALLBACK_IMAGE);
  const isFallback = src === FALLBACK_IMAGE;

  return (
    <Link
      href={href}
      className="group h-[360px] md:h-[380px] rounded-[16px] overflow-hidden border border-[#e8e8e8] dark:border-[#3c3c3e] bg-white dark:bg-[#282829] shadow-[0_2px_12px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_12px_rgba(0,0,0,0.3)] flex flex-col transition-all duration-300 hover:-translate-y-[6px] hover:shadow-[0_12px_32px_rgba(0,0,0,0.14)] dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.5)] hover:scale-[1.02]"
    >
      <div className="relative w-full aspect-16/10 overflow-hidden bg-[#fdf5f5] dark:bg-[#2a1a1a]">
        <Image
          src={src}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 320px"
          className={
            isFallback
              ? "object-contain p-[20px]"
              : "object-cover transition-transform duration-500 group-hover:scale-105"
          }
          style={isFallback ? undefined : { objectPosition: imagePosition }}
          onError={() => setSrc(FALLBACK_IMAGE)}
        />
      </div>
      <div className="flex flex-col flex-1 p-[24px]">
        <h3 className="text-[16px] font-bold leading-[1.4] text-normal-text line-clamp-2">
          {title}
        </h3>
        <p className="mt-[10px] flex-1 text-[14px] leading-[1.6] text-description line-clamp-3">
          {description}
        </p>
        <div className="mt-[20px] inline-flex w-fit items-center gap-[8px] text-[14px] font-medium text-normal-text transition-colors group-hover:text-main">
          <ArrowRightCircle size={25} />
          자세히보기
        </div>
      </div>
    </Link>
  );
}

// 사업 분야 탭의 "주요 제품" 카드. 홈 제품 섹션과 같은 데이터·이미지를 쓴다.
type ProductSummary = {
  id: string;
  href: string; // 제품 상세 페이지 탭 (?tab=제품 id)
  name: string; // 모델명
  category: string;
  description: string;
  image: string;
};

const PRODUCTS_BY_SKILL: Record<string, ProductSummary[]> = {
  robotics: robotProducts.map((p) => ({
    id: p.id,
    href: `/robotics?tab=${p.id}`,
    name: p.modelName,
    category: p.nameKo.highlight + p.nameKo.rest,
    description: p.description.join(" "),
    image: p.image,
  })),
  "smart-glasses": glassProducts.map((p) => ({
    id: p.id,
    href: `/smart-glasses?tab=${p.id}`,
    name: p.name,
    category: p.category,
    description: p.description.join(" "),
    image: p.image,
  })),
};

// 제품 이미지는 투명 배경 누끼라 잘라내지 않고(object-contain) 여백을 두고 보여 준다.
function ProductCard({ product }: { product: ProductSummary }) {
  return (
    <Link
      href={product.href}
      className="group h-full rounded-[16px] overflow-hidden border border-[#e8e8e8] dark:border-[#3c3c3e] bg-white dark:bg-[#282829] shadow-[0_2px_12px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_12px_rgba(0,0,0,0.3)] flex flex-col transition-all duration-300 hover:-translate-y-[6px] hover:shadow-[0_12px_32px_rgba(0,0,0,0.14)] dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
    >
      <div className="relative w-full aspect-16/10 bg-[#f6f7f9] dark:bg-[#232326]">
        <Image
          src={product.image}
          alt={`${product.name} ${product.category}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 320px"
          className="object-contain p-[20px] transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col flex-1 p-[24px]">
        <p className="text-[13px] font-semibold text-main">
          {product.category}
        </p>
        <h4 className="mt-[4px] text-[18px] font-bold leading-[1.4] text-normal-text">
          {product.name}
        </h4>
        <p className="mt-[8px] flex-1 text-[14px] leading-[1.6] text-description line-clamp-2">
          {product.description}
        </p>
        <div className="mt-[20px] inline-flex w-fit items-center gap-[8px] text-[14px] font-medium text-normal-text transition-colors group-hover:text-main">
          <ArrowRightCircle size={25} />
          자세히보기
        </div>
      </div>
    </Link>
  );
}

export default function BusinessContent() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const initialId =
    skillData.find((s) => s.id === tabParam)?.id ?? skillData[0].id;
  const [activeId, setActiveId] = useState(initialId);
  const active = skillData.find((s) => s.id === activeId) ?? skillData[0];

  const [tabOffset, setTabOffset] = useState(0);
  const [visibleCount, setVisibleCount] = useState(VISIBLE_COUNT_DESKTOP);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const handler = () =>
      setVisibleCount(
        mq.matches ? VISIBLE_COUNT_DESKTOP : VISIBLE_COUNT_MOBILE
      );
    handler();
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    setTabOffset((prev) =>
      Math.min(prev, Math.max(0, skillData.length - visibleCount))
    );
  }, [visibleCount]);

  const canScrollLeft = tabOffset > 0;
  const canScrollRight = tabOffset + visibleCount < skillData.length;

  const scrollTabs = (direction: "left" | "right") => {
    // 1개는 겹쳐 보이게 두고 나머지(visibleCount - 1)개를 새로 노출
    const step = Math.max(1, visibleCount - 1);
    const max = Math.max(0, skillData.length - visibleCount);
    setTabOffset((prev) =>
      direction === "left"
        ? Math.max(0, prev - step)
        : Math.min(max, prev + step)
    );
  };

  return (
    <div className="max-w-[1000px] mx-auto px-[24px] pb-[80px] md:pb-[120px]">
      {/* 기술 카테고리 탭 */}
      <div className="flex items-center gap-[4px] mb-[48px] md:mb-[60px]">
        {canScrollLeft && (
          <button
            onClick={() => scrollTabs("left")}
            className="shrink-0 text-black dark:text-white cursor-pointer"
            aria-label="이전 탭"
          >
            <ChevronLeft size={20} />
          </button>
        )}

        <div className="flex-1 overflow-hidden border-b border-[#e0e0e0] dark:border-[#363638] min-w-0">
          <div
            className="flex transition-transform duration-400 ease-out"
            style={{
              width: `${(skillData.length / visibleCount) * 100}%`,
              transform: `translateX(-${(tabOffset / skillData.length) * 100}%)`,
            }}
          >
            {skillData.map((skill) => (
              <button
                key={skill.id}
                onClick={() => setActiveId(skill.id)}
                className={`px-[16px] py-[14px] text-[14px] md:text-[15px] font-medium transition-all truncate text-center cursor-pointer
                  ${
                    activeId === skill.id
                      ? "border-b-[3px] border-main text-normal-text font-semibold -mb-px"
                      : "border-b-[3px] border-transparent text-description hover:text-normal-text"
                  }`}
                style={{ width: `${100 / skillData.length}%` }}
                title={skill.title}
              >
                {skill.title}
              </button>
            ))}
          </div>
        </div>

        {canScrollRight && (
          <button
            onClick={() => scrollTabs("right")}
            className="shrink-0 text-black dark:text-white cursor-pointer"
            aria-label="다음 탭"
          >
            <ChevronRight size={20} />
          </button>
        )}
      </div>

      {/* 기술 설명 영역 */}
      <div className="flex flex-col md:flex-row gap-[32px] md:gap-[48px] mb-[60px] md:mb-[80px]">
        <div className="flex-1 min-w-0">
          <p className="text-[12px] font-semibold tracking-[0.1em] uppercase text-main mb-[12px]">
            Our Business
          </p>
          <h2 className="text-[28px] md:text-[36px] font-semibold leading-[1.2] tracking-[-0.02em] text-normal-text mb-[20px]">
            {active.title}
          </h2>
          <p className="text-[15px] md:text-[16px] leading-[1.8] text-description">
            {active.overview}
          </p>
          {active.productHref && (
            <Link
              href={active.productHref}
              className="group/cta mt-[24px] inline-flex min-h-[44px] items-center gap-[10px] text-[16px] font-semibold text-normal-text transition-colors hover:text-main focus-visible:text-main"
            >
              <ArrowRightCircle
                size={28}
                className="shrink-0 transition-transform group-hover/cta:translate-x-[2px]"
              />
              제품 소개 보기
            </Link>
          )}
        </div>
        <div className="relative shrink-0 w-full md:w-[380px] aspect-4/3 rounded-[16px] overflow-hidden bg-[#f0f0f0] dark:bg-[#282829]">
          <Image
            src={active.imageSrcDetail ?? active.imageSrc}
            alt={active.title}
            fill
            sizes="(max-width: 768px) 100vw, 380px"
            className="object-cover"
          />
        </div>
      </div>

      {/* 주요 제품 그리드: 제품 페이지가 있는 사업 분야(로보틱스·스마트 글라스)만 */}
      {active.productHref && PRODUCTS_BY_SKILL[active.id] && (
        <div className="mb-[60px] md:mb-[80px] last:mb-0">
          <h3 className="text-[18px] md:text-[20px] font-semibold text-normal-text mb-[24px]">
            주요 제품
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px] list-none">
            {PRODUCTS_BY_SKILL[active.id].map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 프로젝트 그리드: 프로젝트가 없으면 제목째 숨긴다 */}
      {active.projects.length > 0 && (
        <div>
          <h3 className="text-[18px] md:text-[20px] font-semibold text-normal-text mb-[24px]">
            주요 프로젝트
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px] list-none">
            {active.projects.map((project) => (
              <li key={project.id}>
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  image={project.image}
                  imagePosition={project.imagePosition}
                  href={`/business/${active.id}/${project.id}`}
                />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
