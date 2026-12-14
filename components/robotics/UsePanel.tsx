import React from "react";
import Image from "next/image";
import { robotRoles, robotUseIntro, robotUses } from "@/data/robotics";
import PanelIntro from "./PanelIntro";
import { Reveal, RevealItem } from "./Reveal";

// 활용 분야 탭 = 인트로 + 활용 카드 + 데이터메티카의 역할
export default function UsePanel() {
  return (
    <>
      <PanelIntro {...robotUseIntro} variant="photo" />

      <Reveal className="mt-[56px] flex list-none snap-x snap-mandatory gap-[12px] overflow-x-auto [scrollbar-width:none] min-[860px]:grid min-[860px]:grid-cols-4">
        {robotUses.map((u, i) => (
          <RevealItem
            key={u.name}
            index={i}
            className="flex-[0_0_58%] snap-start overflow-hidden rounded-[16px] border border-[#e8e8e8] bg-white dark:border-[#3c3c3e] dark:bg-[#282829]"
          >
            <div className="relative aspect-4/3">
              <Image
                src={u.image}
                alt={`${u.name} 활용 장면`}
                fill
                sizes="(min-width: 860px) 230px, 58vw"
                className="object-cover"
              />
            </div>
            <div className="px-[16px] pt-[14px] pb-[16px] break-keep">
              <h3 className="text-[16px] font-bold text-normal-text">
                {u.name}
              </h3>
              <p className="text-[13px] text-description">{u.description}</p>
            </div>
          </RevealItem>
        ))}
      </Reveal>

      <Reveal
        as="div"
        className="mt-[64px] grid divide-y divide-[#e8e8e8] rounded-[20px] border border-[#e8e8e8] bg-white min-[860px]:grid-cols-3 min-[860px]:divide-x min-[860px]:divide-y-0 dark:divide-[#3c3c3e] dark:border-[#3c3c3e] dark:bg-[#282829]"
      >
        {robotRoles.map((r, i) => (
          <RevealItem
            as="div"
            key={r.tag}
            index={i}
            className="px-[26px] py-[28px] break-keep"
          >
            <p className="mb-[10px] text-[12px] font-bold text-main">{r.tag}</p>
            <h3 className="mb-[8px] text-[18px] font-bold text-normal-text">
              {r.name}
            </h3>
            <p className="text-[14px] leading-[1.65] text-description">
              {r.description}
            </p>
          </RevealItem>
        ))}
      </Reveal>
    </>
  );
}
