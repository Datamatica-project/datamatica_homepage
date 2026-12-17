"use client";

import Footer from "@/components/layout/Footer";
import MainPage from "@/components/home/MainPage";
import NextButton from "@/components/home/NextButton";
import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import { useTheme } from "@/components/ThemeProvider";
import { INTRO_WALL_COLOR } from "@/components/home/constants";

const Terrain = dynamic(() => import("@/components/Terrain"), { ssr: false });

const TERRAIN_MOTION_END_VH = 1.0;
const TERRAIN_FADE_START_VH = 0.88;
const TERRAIN_SECTION_HEIGHT_VH = TERRAIN_MOTION_END_VH + 1;

export default function HomeClient() {
  const { isDark } = useTheme();
  const [overlayOpacity, setOverlayOpacity] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const vh = window.innerHeight;
      const sy = window.scrollY;
      const fadeStart = TERRAIN_FADE_START_VH * vh;
      const fadeEnd = TERRAIN_MOTION_END_VH * vh;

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
  }, []);

  return (
    <main className="bg-[#F6F7F9] dark:bg-[#1c1c1e]">
      <NextButton />
      {/* 인트로 종료 오버레이: 로보틱스 섹션 상단 벽 색으로 덮어 경계 없이 이어지게 한다 */}
      <div
        className="fixed inset-0 z-10 pointer-events-none"
        style={{
          opacity: overlayOpacity,
          backgroundColor: isDark ? INTRO_WALL_COLOR.dark : INTRO_WALL_COLOR.light,
        }}
      />

      <section
        className="relative"
        style={{ height: `${TERRAIN_SECTION_HEIGHT_VH * 100}vh` }}
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          <Terrain
            isDark={true}
            overlayOpacity={overlayOpacity}
            scrollEndVh={TERRAIN_MOTION_END_VH}
          />
        </div>
      </section>

      <div className="relative z-20">
        <MainPage />
        <Footer />
      </div>
    </main>
  );
}
