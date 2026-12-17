import { robotProducts, type RobotProduct } from "./index";
import type { ProductFeature, SpecRow } from "./product";

// 로보틱스 상세 페이지(/robotics) 데이터.
// 제품명·헤드라인·대표 이미지는 홈과 같은 robotProducts를 쓰고, 여기에는 상세 내용만 둔다.
// 스펙 수치 출처: LimX Dynamics 공식 스펙 페이지 (2026-12-08 확인). 제조사 공식 자료로만 고친다.

const IMAGE_DIR = "/business/robotics/detail";

// 탭 id는 주소에 그대로 쓰인다: /robotics?tab=oli
export const ROBOTICS_TABS = [
  { id: "tron2", label: "TRON 2" },
  { id: "oli", label: "OLI" },
  { id: "use", label: "활용 분야" },
] as const;

export type RoboticsTabId = (typeof ROBOTICS_TABS)[number]["id"];
type RobotId = Exclude<RoboticsTabId, "use">;

export interface RobotForm {
  image: string;
  name: string;
  description: string;
  alt: string;
  main?: boolean; // "대표 구성" 배지
}

export type { SpecRow };
export type RobotFeature = ProductFeature;

// 챕터 아이콘 종류. 아이콘 모양은 VideoChapters.tsx에 있다.
export type ChapterIcon =
  | "patrol"
  | "inspection"
  | "manipulation"
  | "mobility"
  | "charging";

export interface VideoChapter {
  icon: ChapterIcon;
  name: string;
  start: number; // 시작 시각(초). 끝은 다음 챕터의 start(마지막은 영상 끝)
  description: string;
}

export interface SceneVideo {
  src: string;
  poster: string; // 재생 전에 보이는 정지 화면
  chapters: VideoChapter[];
}

interface RobotDetailContent {
  description: string;
  forms: RobotForm[];
  features: RobotFeature[];
  spec: SpecRow[]; // 항상 보이는 핵심 행
  specMore: SpecRow[]; // "전체 스펙 보기"를 펼치면 보이는 행
  // 현장 시나리오 영상. 값이 없으면 현장 시나리오 섹션 전체를 숨긴다.
  sceneVideo?: SceneVideo;
}

// description은 홈용(줄 단위 배열) 대신 상세용 문장으로 바꿔 쓴다
export type RobotDetail = Omit<RobotProduct, "description"> &
  RobotDetailContent;

const DETAILS: Record<RobotId, RobotDetailContent> = {
  tron2: {
    description:
      "듀얼 암, 휠 레그, 이족 보행을 자유롭게 전환하는 로봇입니다. 용도에 맞게 형태를 바꿔 순찰부터 조작까지 하나의 플랫폼으로 대응합니다.",
    forms: [
      {
        image: `${IMAGE_DIR}/form-dual-arm.webp`,
        name: "듀얼 암",
        description: "고정형 상체로 정밀 조작",
        alt: "듀얼 암 형태",
      },
      {
        image: "/business/robotics/tron2.webp",
        name: "휠 레그",
        description: "바퀴로 이동하며 팔로 작업",
        alt: "휠 레그 형태",
        main: true,
      },
      {
        image: `${IMAGE_DIR}/form-sole.webp`,
        name: "이족 (Sole)",
        description: "두 발로 걸어 지형에 대응",
        alt: "이족 형태",
      },
    ],
    features: [
      {
        value: 3,
        unit: "형태",
        title: "세 가지 형태 전환",
        description: "듀얼 암 · 휠 레그 · 이족",
      },
      {
        value: 7,
        unit: "DoF",
        title: "듀얼 암 조작",
        description: "도달 거리 73cm · 작업 높이 최대 1.5m",
      },
      {
        value: 3,
        unit: "RGBD",
        title: "전방위 인지",
        description: "머리 · 허리 · 손목 카메라와 능동 안전 경계",
      },
      {
        value: "ROS",
        unit: "1/2",
        title: "개방형 개발 환경",
        description: "VLA 데이터 수집·학습 · Python · C++",
      },
    ],
    spec: [
      ["형태", "듀얼 암 / 휠 레그 / 이족(Sole) 전환"],
      ["자유도", "팔 7 (한쪽) · 다리 5 (한쪽) · 능동 비전 헤드 2"],
      ["엔드 이펙터 최대 하중", "팔당 5kg (확장 시 3kg)"],
      ["반복 위치 정밀도", "±0.5mm"],
      ["최대 이동 속도", "이족 2~3m/s · 휠 3~5m/s"],
      ["최대 등판각", "이족 15° · 휠 30°"],
      ["최대 단차", "20cm"],
      ["최대 적재", "평지 보행 30kg · 계단 20kg"],
    ],
    specMore: [
      ["배터리", "삼원계 리튬 9Ah, 교체식 / 충전 20→80% 30분"],
      ["센서", "허리 · 머리 · 손목 RGBD 카메라, IMU"],
      ["연산", "Intel Core Ultra, 2TB"],
      ["개발 환경", "Python, C++, ROS1/ROS2"],
    ],
    // 원본: 로봇&글라스/영상/Tron2 Video.mp4 (1080p 113MB) → 720p로 다시 압축
    sceneVideo: {
      src: "/business/robotics/tron2.mp4",
      poster: "/business/robotics/tron2-poster.webp",
      chapters: [
        {
          icon: "patrol",
          name: "자율 순찰",
          start: 0,
          description:
            "주변 환경을 인식하고 산업시설 내 순찰 경로를 자율적으로 이동합니다.",
        },
        {
          icon: "inspection",
          name: "지능형 설비 점검",
          start: 18,
          description:
            "다양한 센서와 열화상 카메라를 활용해 주요 시설 및 설비를 점검합니다.",
        },
        {
          icon: "manipulation",
          name: "능동형 설비 조작",
          start: 34,
          description:
            "로봇팔과 유연한 자세 제어를 통해 현장 설비 점검 및 조작을 수행합니다.",
        },
        {
          icon: "mobility",
          name: "복합 환경 주행",
          start: 63,
          description:
            "협소한 통로, 급격한 방향 전환, 계단 등 다양한 환경에서 이동합니다.",
        },
        {
          icon: "charging",
          name: "자율 복귀 및 충전",
          start: 89,
          description:
            "배터리 잔량을 감지하고 충전 스테이션으로 스스로 복귀하여 충전합니다.",
        },
      ],
    },
  },
  oli: {
    description:
      "사람과 같은 스케일의 몸체로 보행, 조작, 상호작용하는 플랫폼입니다. 사람을 위해 만들어진 공간과 도구를 그대로 활용합니다.",
    forms: [
      {
        image: `${IMAGE_DIR}/oli-front.webp`,
        name: "인지 시스템",
        description: "헤드 · 가슴 뎁스 카메라",
        alt: "상반신 정면",
      },
      {
        image: `${IMAGE_DIR}/oli-back.webp`,
        name: "전신 31 자유도",
        description: "사람과 같은 관절 구성",
        alt: "뒤쪽 전신",
      },
      {
        image: `${IMAGE_DIR}/oli-exploded.webp`,
        name: "관절 모듈 구조",
        description: "최대 관절 토크 150N·m",
        alt: "다리 관절 분해도",
      },
    ],
    features: [
      {
        value: 165,
        unit: "cm",
        title: "풀사이즈 휴머노이드",
        description: "총 31 자유도의 전신 구동",
      },
      {
        value: 5,
        unit: "지 핸드",
        title: "교체형 엔드 이펙터",
        description: "5지 손 또는 2지 · 3지 그리퍼 선택",
      },
      {
        value: 157,
        unit: "TOPS",
        title: "듀얼 컴퓨트 인지",
        description: "모션·인지 연산 분리, 깊이 카메라 + LiDAR",
      },
      {
        value: "SDK",
        title: "개방형 개발 환경",
        description: "URDF · 시뮬레이터 지원, 배터리 퀵스왑",
      },
    ],
    spec: [
      ["키 / 어깨너비 / 팔 길이", "165cm / 55cm / 70cm"],
      ["무게 (배터리 포함)", "≤55kg"],
      ["자유도", "총 31 (다리 6×2, 팔 7×2, 허리 3, 목 2)"],
      ["엔드 이펙터 (선택)", "5지 휴머노이드 손(6 DoF) / 2지 · 3지 그리퍼"],
      ["팔 하나당 최대 하중", "3kg"],
      ["최대 이동 속도", "5km/h"],
      ["최대 관절 토크", "150N·m"],
      ["배터리", "9,500mAh, 약 1.5시간, 슬라이드 교체식"],
    ],
    specMore: [
      [
        "센서",
        "6축 IMU, 머리 · 가슴 · 골반 깊이 카메라, 손목 카메라 마운트, LiDAR",
      ],
      ["연산", "모션 제어 RK3588 + 인지 Orin NX (157 TOPS)"],
      ["통신", "Wi-Fi 6, Bluetooth, 5G, 기가비트 이더넷"],
    ],
  },
};

export const getRobotDetail = (id: RobotId): RobotDetail => {
  const product = robotProducts.find((p) => p.id === id);
  if (!product) throw new Error(`robotProducts에 "${id}" 제품이 없습니다.`);
  return { ...product, ...DETAILS[id] };
};

export const robotUseIntro = {
  category: "Applications",
  title: "활용 분야",
  lead: "현장에서 이렇게 쓰입니다.",
  description:
    "TRON 2와 OLI를 기반으로 순찰·점검·시설 관리 등 산업 현장에 맞는 로봇 솔루션을 제공합니다. 데이터메티카의 AI·소프트웨어 역량으로 고객 요구에 맞춘 기능 개발과 시스템 연동을 지원합니다.",
  image: `${IMAGE_DIR}/scene-patrol.webp`,
  imageAlt: "지하 공동구를 순찰하는 TRON 2",
};

export const robotUses = [
  {
    image: `${IMAGE_DIR}/use-inspection.webp`,
    name: "설비 순찰·점검",
    description: "공동구 · 공장 통로 · 건물 복도",
  },
  {
    image: `${IMAGE_DIR}/use-logistics.webp`,
    name: "물류·조작",
    description: "산업 현장의 운반과 작업",
  },
  {
    image: `${IMAGE_DIR}/use-guide.webp`,
    name: "안내·전시",
    description: "방문객 응대와 상호작용",
  },
  {
    image: `${IMAGE_DIR}/use-research.webp`,
    name: "연구·교육",
    description: "VLA · 임바디드 AI 연구",
  },
];

export const robotRoles = [
  {
    tag: "Supply",
    name: "공급",
    description: "TRON 2 · OLI의 공급과 안전한 현장 도입을 지원합니다.",
  },
  {
    tag: "Develop",
    name: "기능 개발",
    description:
      "순찰 · 점검 · 조작 등 고객 요구에 맞춘 기능을 AI · 소프트웨어로 개발합니다.",
  },
  {
    tag: "Integrate",
    name: "시스템 연동",
    description: "스마트 항만 · 디지털 트윈 등 기존 운영 시스템과 연동합니다.",
  },
];
