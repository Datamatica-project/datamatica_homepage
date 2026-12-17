"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Gnb from "./Gnb";
import { useTheme } from "./ThemeProvider";
import { FIRST_SECTION_ID } from "./home/constants";

export default function GnbWrapper() {
  const { isDark, toggleTheme } = useTheme();
  const pathname = usePathname();
  const isMainPage = pathname === "/";
  const [overlayOpacity, setOverlayOpacity] = useState(isMainPage ? 0 : 1);
  const [firstSectionInView, setFirstSectionInView] = useState(false);

  useEffect(() => {
    if (!isMainPage) return;

    const handleScroll = () => {
      const vh = window.innerHeight;
      const sy = window.scrollY;
      const fadeStart = 3.5 * vh;
      const fadeEnd = 4.0 * vh;

      let opacity = 0;
      if (sy >= fadeStart && sy < fadeEnd) {
        opacity = (sy - fadeStart) / (fadeEnd - fadeStart);
      } else if (sy >= fadeEnd) {
        opacity = 1;
      }
      setOverlayOpacity(opacity);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMainPage]);

  useEffect(() => {
    if (!isMainPage) {
      return;
    }
    const el = document.getElementById(FIRST_SECTION_ID);
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // 첫 섹션이 보이는 중이거나 이미 위로 지나갔으면 불투명.
        // (지나간 경우를 빼면 첫 섹션 아래 섹션들에서 GNB가 다시 투명해진다)
        setFirstSectionInView(entry.isIntersecting || entry.boundingClientRect.top < 0);
      },
      { threshold: 0, rootMargin: "-64px 0px 0px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isMainPage]);

  // 홈이 아닌 페이지는 처음부터 불투명. 홈에서는 스크롤 위치와 첫 섹션 노출 여부로 정한다
  const effectiveOpacity =
    !isMainPage || firstSectionInView ? 1 : overlayOpacity;

  return (
    <Gnb
      overlayOpacity={effectiveOpacity}
      isDark={isDark}
      onThemeToggle={toggleTheme}
    />
  );
}
