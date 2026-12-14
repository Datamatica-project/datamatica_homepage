import React from "react";
import Image from "next/image";
import type { RobotDetail } from "@/data/robotics";
import FeatureGrid from "./FeatureGrid";
import PanelIntro from "./PanelIntro";
import SceneGallery from "./SceneGallery";
import SpecSection, { PANEL_H3_CLASS } from "./SpecSection";
import { Reveal, RevealItem } from "./Reveal";

// 제품 탭 = 인트로 + 형태(디테일) 카드 + 특징 + 스펙 + 현장 시나리오
export default function RobotPanel({ robot }: { robot: RobotDetail }) {
  return (
    <>
      <PanelIntro
        category={`${robot.name} · ${robot.nameKo.highlight}${robot.nameKo.rest}`}
        title={robot.modelName}
        lead={robot.headline.join(" ")}
        description={robot.description}
        image={robot.image}
        imageAlt={`${robot.model} 제품 이미지`}
      />

      {/* 모바일: 다음 카드가 살짝 보이는 가로 스크롤 */}
      <Reveal className="mt-[56px] flex list-none snap-x snap-mandatory gap-[12px] overflow-x-auto [scrollbar-width:none] min-[860px]:grid min-[860px]:grid-cols-3">
        {robot.forms.map((f, i) => (
          <RevealItem
            key={f.name}
            index={i}
            className="flex-[0_0_58%] snap-start overflow-hidden rounded-[20px] bg-white dark:bg-[#282829]"
          >
            <div className="bg-[linear-gradient(180deg,#d3d7dd,#f1f3f5)] px-[16px] pt-[16px] dark:bg-[linear-gradient(180deg,#101216,#2b2f36)]">
              <div className="relative aspect-3/4">
                <Image
                  src={f.image}
                  alt={`${robot.modelName} ${f.alt}`}
                  fill
                  sizes="(min-width: 860px) 290px, 58vw"
                  className="object-contain object-bottom"
                />
              </div>
            </div>
            <div className="px-[18px] pt-[14px] pb-[18px] break-keep">
              <p className="text-[16px] font-bold text-normal-text">
                {f.name}
                {f.main && (
                  <span className="ml-[8px] inline-block rounded-[10px] bg-main/12 px-[8px] py-[2px] align-[2px] text-[11px] text-main">
                    대표 구성
                  </span>
                )}
              </p>
              <p className="text-[14px] text-description">{f.description}</p>
            </div>
          </RevealItem>
        ))}
      </Reveal>

      <FeatureGrid features={robot.features} />

      <SpecSection
        rows={robot.spec}
        moreRows={robot.specMore}
        source="출처: LimX Dynamics 공식 스펙 · 사용 환경과 버전에 따라 달라질 수 있습니다."
      />

      {/* 현장 시나리오는 편집 영상이 준비된 뒤(sceneVideo 값이 생기면) 공개한다 */}
      {robot.scenes && robot.sceneVideo && (
        <div className="mt-[56px]">
          <h3 className={PANEL_H3_CLASS}>현장 시나리오</h3>
          <SceneGallery scenes={robot.scenes} video={robot.sceneVideo} />
        </div>
      )}
    </>
  );
}
