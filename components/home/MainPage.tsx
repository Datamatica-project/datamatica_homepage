import React from "react";
import OurRobotics from "./OurRobotics";
import OurSmartGlasses from "./OurSmartGlasses";
import OurBusiness from "./OurBusiness";
import OurProjects from "./OurProjects";
import OurClients from "./OurClients";
import OurNews from "./OurNews";
import ContactUs from "./ContactUs";

export default function MainPage() {
  return (
    <div className="relative w-full bg-[#F6F7F9] dark:bg-[#1c1c1e]">
      {/* 컨텐츠: UI 등장 애니메이션 (CSS transition) */}
      <div className="relative z-10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
        {/* scroll-mt: GNB "홈"(scrollIntoView)·/#section-robotics 이동 시 GNB 높이만큼 띄워서 멈춤 (GNB_HEIGHT와 동일) */}
        <div id="section-robotics" className="scroll-mt-[64px]">
          <OurRobotics />
        </div>
        <div id="section-glasses">
          <OurSmartGlasses />
        </div>
        <div id="section-business">
          <OurBusiness />
        </div>
        <div id="section-projects">
          <OurProjects />
        </div>
        <div id="section-clients">
          <OurClients />
        </div>
        <div id="section-news">
          <OurNews />
        </div>
        <div id="section-contact">
          <ContactUs />
        </div>
      </div>
    </div>
  );
}
