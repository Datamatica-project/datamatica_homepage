"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { ChevronRight, Close, Moon, Sun } from "./Icons";
import { FIRST_SECTION_ID } from "./home/constants";

const MAIN_COLOR = "#d94a52";
const HOME_HREF = `/#${FIRST_SECTION_ID}`;

type NavLink = { label: string; href: string };
type NavGroup = { label: string; children: NavLink[] };
type NavItem = NavLink | NavGroup;

const NAV_ITEMS: NavItem[] = [
  { label: "홈", href: HOME_HREF },
  { label: "사업분야", href: "/business" },
  { label: "회사연혁", href: "/history" },
  { label: "소식/뉴스", href: "/news" },
  {
    label: "제품",
    children: [
      { label: "로보틱스", href: "/robotics" },
      { label: "스마트 글라스", href: "/smart-glasses" },
    ],
  },
];

const isNavGroup = (item: NavItem): item is NavGroup => "children" in item;

export default function Gnb({
  overlayOpacity,
  isDark,
  onThemeToggle,
}: {
  overlayOpacity: number;
  isDark: boolean;
  onThemeToggle: () => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const isMain = overlayOpacity >= 1;
  // isMain 구간에서는 isDark 반영, terrain 구간은 항상 밝은 텍스트
  const iconColor = isMain
    ? isDark
      ? "rgba(255,255,255,0.9)"
      : "#121212"
    : "rgba(255,255,255,0.9)";
  const [menuOpen, setMenuOpen] = useState(false);
  // 데스크탑 드롭다운 / 모바일 드로어 하위 메뉴 펼침 상태
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileGroupOpen, setMobileGroupOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  // 데스크탑 드롭다운은 클릭으로만 연다(호버로 열지 않음). 열려 있을 때 바깥을 누르면 닫는다.
  useEffect(() => {
    if (!dropdownOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [dropdownOpen]);

  // 메뉴 열릴 때 스크롤 막기
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // 드로어 배경색
  const drawerBg = isMain ? (isDark ? "#252527" : "#ffffff") : "#1c1c1e";
  const drawerText = isMain
    ? isDark
      ? "rgba(255,255,255,0.9)"
      : "#121212"
    : "rgba(255,255,255,0.9)";

  const dividerColor = isMain && !isDark ? "#ebebeb" : "#323234";

  const navigate = (href: string) => {
    // 메인에서 "홈"은 페이지 이동 대신 첫 섹션으로 스크롤
    if (href === HOME_HREF && pathname === "/") {
      document.getElementById(FIRST_SECTION_ID)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }
    router.push(href);
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 border-b border-transparent transition-[background-color,backdrop-filter,border-color] duration-300"
        style={{
          backgroundColor: isDark
            ? `rgba(10,10,12,${0.78 * overlayOpacity})`
            : `rgba(255,255,255,${0.78 * overlayOpacity})`,
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderColor: isDark
            ? `rgba(43,43,46,${overlayOpacity})`
            : `rgba(226,226,229,${0.9 * overlayOpacity})`,
        }}
      >
        <div className="max-w-[1200px] mx-auto px-[24px] h-[64px] flex items-center justify-between">
          {/* 로고 – 클릭 시 페이지 최상단으로 스크롤 */}
          <Link
            href="/"
            onClick={(e) => {
              if (window.location.pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="cursor-pointer"
          >
            <Image
              src="/header/headerlogo.png"
              alt="DataMatica"
              width={148}
              height={36}
              style={{
                filter: "none",
                transition: "filter 0.3s ease",
              }}
              priority
            />
          </Link>

          {/* 데스크탑: 메뉴 + 테마 토글 */}
          <div className="hidden md:flex items-center gap-[36px]">
            <ul className="flex items-center gap-[36px]">
              {NAV_ITEMS.map((item) =>
                isNavGroup(item) ? (
                  <li
                    key={item.label}
                    ref={dropdownRef}
                    className="relative"
                    onKeyDown={(e) => {
                      if (e.key === "Escape") setDropdownOpen(false);
                    }}
                    // 키보드로 메뉴 밖으로 포커스가 나가면 닫는다
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                        setDropdownOpen(false);
                      }
                    }}
                  >
                    <button
                      aria-haspopup="true"
                      aria-expanded={dropdownOpen}
                      className="cursor-pointer flex items-center gap-[10px] text-[17px] font-semibold transition-colors duration-300"
                      style={{ color: dropdownOpen ? MAIN_COLOR : iconColor }}
                      onClick={() => setDropdownOpen((v) => !v)}
                      // 닫혀 있을 때도 다른 메뉴처럼 호버 색은 준다 (열리지는 않음)
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = MAIN_COLOR;
                      }}
                      onMouseLeave={(e) => {
                        if (!dropdownOpen) e.currentTarget.style.color = iconColor;
                      }}
                    >
                      {item.label}
                      <ChevronRight
                        size={12}
                        className={`transition-transform duration-200 ${dropdownOpen ? "-rotate-90" : "rotate-90"}`}
                      />
                    </button>

                    {/* 드롭다운 패널: 버튼을 클릭하면 열리고, 다시 클릭·바깥 클릭·Esc로 닫힌다 */}
                    <div
                      className="absolute left-1/2 top-full pt-[14px] transition-[opacity,transform] duration-200"
                      style={{
                        opacity: dropdownOpen ? 1 : 0,
                        pointerEvents: dropdownOpen ? "auto" : "none",
                        transform: `translateX(-50%) translateY(${dropdownOpen ? 0 : -4}px)`,
                      }}
                    >
                      <ul
                        className="min-w-[160px] rounded-[12px] py-[8px] shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
                        style={{
                          backgroundColor: drawerBg,
                          border: `1px solid ${dividerColor}`,
                        }}
                      >
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <button
                              tabIndex={dropdownOpen ? 0 : -1}
                              className="cursor-pointer w-full whitespace-nowrap text-left px-[18px] py-[10px] text-[15px] font-medium transition-colors duration-200"
                              style={{ color: drawerText }}
                              onClick={() => {
                                navigate(child.href);
                                setDropdownOpen(false);
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.color = MAIN_COLOR;
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.color = drawerText;
                              }}
                            >
                              {child.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ) : (
                  <li key={item.label}>
                    <button
                      className="cursor-pointer text-[17px] font-semibold transition-colors duration-300"
                      style={{ color: iconColor }}
                      onClick={() => navigate(item.href)}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = MAIN_COLOR;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = iconColor;
                      }}
                    >
                      {item.label}
                    </button>
                  </li>
                )
              )}
            </ul>

            {/* 라이트 / 다크 토글 */}
            <button
              onClick={onThemeToggle}
              aria-label={isDark ? "라이트 모드로 전환" : "다크 모드로 전환"}
              className="cursor-pointer flex items-center justify-center w-[36px] h-[36px] rounded-full transition-colors duration-200"
              style={{
                color: iconColor,
                backgroundColor:
                  isMain && !isDark
                    ? "rgba(0,0,0,0.06)"
                    : "rgba(255,255,255,0.12)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  isMain && !isDark
                    ? "rgba(0,0,0,0.12)"
                    : "rgba(255,255,255,0.22)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  isMain && !isDark
                    ? "rgba(0,0,0,0.06)"
                    : "rgba(255,255,255,0.12)";
              }}
            >
              {isDark ? <Sun /> : <Moon />}
            </button>
          </div>

          {/* 모바일: 테마토글 + 햄버거 */}
          <div className="flex md:hidden items-center gap-[12px]">
            <button
              onClick={onThemeToggle}
              aria-label={isDark ? "라이트 모드로 전환" : "다크 모드로 전환"}
              className="cursor-pointer flex items-center justify-center w-[36px] h-[36px] rounded-full transition-colors duration-200"
              style={{
                color: iconColor,
                backgroundColor:
                  isMain && !isDark
                    ? "rgba(0,0,0,0.06)"
                    : "rgba(255,255,255,0.12)",
              }}
            >
              {isDark ? <Sun /> : <Moon />}
            </button>

            {/* 햄버거 버튼 */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="메뉴 열기/닫기"
              className="cursor-pointer flex flex-col justify-center items-center w-[36px] h-[36px] gap-[5px]"
            >
              <span
                className="block w-[22px] h-[2px] rounded-full transition-all duration-300 origin-center"
                style={{
                  backgroundColor: iconColor,
                  transform: menuOpen
                    ? "translateY(7px) rotate(45deg)"
                    : "none",
                }}
              />
              <span
                className="block w-[22px] h-[2px] rounded-full transition-all duration-300"
                style={{
                  backgroundColor: iconColor,
                  opacity: menuOpen ? 0 : 1,
                }}
              />
              <span
                className="block w-[22px] h-[2px] rounded-full transition-all duration-300 origin-center"
                style={{
                  backgroundColor: iconColor,
                  transform: menuOpen
                    ? "translateY(-7px) rotate(-45deg)"
                    : "none",
                }}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* 모바일 드로어 오버레이 */}
      <div
        className="fixed inset-0 z-40 md:hidden transition-opacity duration-300"
        style={{
          backgroundColor: "rgba(0,0,0,0.4)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
        }}
        onClick={() => setMenuOpen(false)}
      />

      {/* 모바일 드로어 패널 */}
      <div
        className="fixed top-0 right-0 h-full w-[280px] z-50 md:hidden flex flex-col transition-transform duration-300 ease-out"
        style={{
          backgroundColor: drawerBg,
          transform: menuOpen ? "translateX(0)" : "translateX(100%)",
        }}
      >
        {/* 드로어 헤더 */}
        <div
          className="flex items-center justify-between px-[24px] h-[64px] shrink-0"
          style={{
            borderBottom: `1px solid ${isMain && !isDark ? "#ebebeb" : "#323234"}`,
          }}
        >
          <Image
            src="/header/headerlogo.png"
            alt="DataMatica"
            width={120}
            height={29}
            style={{
              filter: isMain && !isDark ? "none" : "brightness(0) invert(1)",
            }}
          />
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="메뉴 닫기"
            className="cursor-pointer flex items-center justify-center w-[36px] h-[36px]"
          >
            <Close color={drawerText} />
          </button>
        </div>

        {/* 드로어 메뉴 */}
        <ul className="flex flex-col px-[24px] py-[32px] gap-[8px]">
          {NAV_ITEMS.map((item) => {
            const rowStyle = {
              color: drawerText,
              borderBottom: `1px solid ${isMain && !isDark ? "#f0f0f0" : "#323234"}`,
            };

            if (!isNavGroup(item)) {
              return (
                <li key={item.label}>
                  <button
                    className="cursor-pointer w-full text-left text-[20px] font-semibold py-[14px] transition-colors duration-200"
                    style={rowStyle}
                    onClick={() => {
                      navigate(item.href);
                      setMenuOpen(false);
                    }}
                  >
                    {item.label}
                  </button>
                </li>
              );
            }

            // 하위 메뉴: 아코디언으로 펼침
            return (
              <li key={item.label}>
                <button
                  aria-expanded={mobileGroupOpen}
                  className="cursor-pointer w-full flex items-center justify-between text-left text-[20px] font-semibold py-[14px] transition-colors duration-200"
                  style={rowStyle}
                  onClick={() => setMobileGroupOpen((v) => !v)}
                >
                  {item.label}
                  <ChevronRight
                    size={16}
                    className={`transition-transform duration-200 ${mobileGroupOpen ? "-rotate-90" : "rotate-90"}`}
                  />
                </button>
                {mobileGroupOpen && (
                  <ul className="flex flex-col py-[6px]">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <button
                          className="cursor-pointer w-full text-left text-[17px] font-medium py-[12px] pl-[16px] opacity-80"
                          style={{ color: drawerText }}
                          onClick={() => {
                            navigate(child.href);
                            setMenuOpen(false);
                          }}
                        >
                          {child.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
