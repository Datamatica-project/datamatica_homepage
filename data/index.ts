export interface ProjectItem {
  id: string;
  title: string;
  description: string; // 카드용 짧은 설명
  overview: string; // 상세 페이지 개요
  date: string; // 수행 시점, "YYYY-MM" 형식 (홈 Our Projects 최신순 정렬 기준)
  image: string; // 대표 이미지
  // 카드 비율에 맞춰 잘릴 때 남길 위치 (CSS object-position). 없으면 가운데. 예: "left"
  imagePosition?: string;
  images: string[]; // 상세 갤러리 이미지
  technologies: string[];
  results: string[];
}

export interface SkillDataItem {
  id: string;
  title: string;
  titleEn: string;
  description: string; // <br /> 포함, 메인 홈 카드용
  overview: string; // 사업 페이지 기술 설명 영역용
  imageSrc: string; // 홈 ourBusiness 슬라이더 썸네일
  imageSrcDetail?: string; // 사업 분야 페이지 메인 이미지 (없으면 imageSrc 사용)
  // 제품 상세 페이지 경로. 있으면 사업 분야 탭에 "제품 소개 보기" 버튼과 "주요 제품" 카드를 보여 준다.
  productHref?: string;
  projects: ProjectItem[];
}

// 기술 데이터
export const skillData: SkillDataItem[] = [
  {
    id: "robotics",
    title: "로보틱스",
    titleEn: "Robotics",
    description: "산업 현장을 움직이는<br /> 지능형 로봇 솔루션.",
    overview:
      "모듈형 로봇 TRON 2와 휴머노이드 로봇 OLI를 기반으로 순찰·점검·시설 관리 등 산업 현장에 맞는 로봇 솔루션을 제공합니다. 데이터메티카의 AI·소프트웨어 역량으로 고객 요구에 맞춘 기능 개발과 시스템 연동을 지원합니다.",
    imageSrc: "/business/robotics/thumbnail_home.png",
    imageSrcDetail: "/business/robotics/thumbnail_business.png",
    productHref: "/robotics",
    projects: [],
  },
  {
    id: "smart-glasses",
    title: "스마트 글라스",
    titleEn: "Smart Glasses",
    description: "일상부터 산업 현장까지,<br /> 눈앞에 펼쳐지는 스마트 디바이스.",
    overview:
      "실시간 번역·내비게이션을 지원하는 AI 글라스, PC·스마트폰과 연결해 눈앞에 대형 화면을 띄우는 AR 글라스, 카메라와 터치 조작을 갖춘 산업용 글라스까지 다양한 스마트 글라스를 공급합니다. 고객 요구에 맞춘 애플리케이션과 산업용 AI 기능을 추가로 개발해 현장 적용을 지원합니다.",
    imageSrc: "/business/smartGlasses/thumbnail_home.png",
    imageSrcDetail: "/business/smartGlasses/thumbnail_business.png",
    productHref: "/smart-glasses",
    projects: [],
  },
  {
    id: "smart-port",
    title: "스마트 항만 시스템",
    titleEn: "Smart Port System",
    description: "항만 운영 효율화를 위한<br /> 지능형 통합 관리 솔루션.",
    overview:
      "항만 내 차량·장비·작업자의 운영 데이터를 통합 관리하고, AI 기반 현장 시스템을 통해 작업 효율성과 안전성을 향상시키는 스마트 항만 솔루션을 구축합니다.",
    imageSrc: "/business/smartPort/thumbnail_home.png",
    imageSrcDetail: "/business/smartPort/thumbnail_business.png",
    projects: [
      {
        id: "port-fms",
        title: "항만 FMS 시스템",
        description:
          "항만 차량 및 장비의 운행·작업 정보를 통합 관리하는 FMS 플랫폼",
        date: "2026-08",
        overview:
          "항만 내에서 운영되는 차량과 주요 장비의 위치, 운행 상태, 작업 정보를 실시간으로 수집하고 관리하는 FMS(Fleet Management System)입니다. 차량 및 장비의 운영 현황을 통합 모니터링하고 작업 이력과 상태 정보를 체계적으로 관리하여 항만 운영의 효율성과 관리 편의성을 향상시킵니다. 웹 기반 통합 관리 화면을 통해 주요 운영 정보를 시각화하고 현장 상황을 신속하게 파악할 수 있도록 지원합니다.",
        image: "/business/project/smartPort/fms1.png",
        imagePosition: "left", // 대시보드 왼쪽(선박·시계·작업 물량)이 잘리지 않게
        images: [],
        technologies: [
          "FMS",
          "Real-time Monitoring",
          "GPS",
          "Data Visualization",
          "Dashboard",
        ],
        results: [
          "항만 차량 및 장비 통합 운영 관리 시스템 구축",
          "차량·장비 위치 및 운행 상태 모니터링 기능 개발",
          "작업 현황 및 운영 데이터 시각화 대시보드 구축",
        ],
      },
      {
        id: "ai-glass",
        title: "AI Glass 현장 지원 시스템",
        description: "AI Glass 기반 항만 작업자용 실시간 현장 정보 지원 시스템",
        date: "2026-08",
        overview:
          "항만 작업자가 착용하는 AI Glass와 연계하여 현장에서 필요한 작업 정보와 시스템 데이터를 실시간으로 제공하는 지능형 작업 지원 시스템입니다. 작업자는 별도의 단말기 조작 없이 현장에서 필요한 정보를 확인할 수 있으며, 중앙 시스템과 연계하여 작업 상태 및 관련 데이터를 효율적으로 공유할 수 있습니다. 이를 통해 작업자의 정보 접근성을 높이고 현장 업무의 효율성과 안전성을 향상시킵니다.",
        image: "/business/project/smartPort/aiGlass1.png",
        images: [],
        technologies: [
          "AI Glass",
          "Wearable Device",
          "Real-time Data",
          "API Integration",
          "Industrial UX",
        ],
        results: [
          "AI Glass 연동 현장 작업 지원 시스템 개발",
          "작업자용 실시간 정보 제공 인터페이스 구축",
          "항만 운영 시스템과 현장 단말 간 데이터 연계 기능 구현",
        ],
      },
    ],
  },
  {
    id: "ai-data",
    title: "인공지능 데이터 구축",
    titleEn: "AI Data Construction",
    description: "AI 학습을 위한<br /> 고품질 데이터 구축 솔루션.",
    overview:
      "이미지·음성·텍스트·LiDAR 등 다양한 데이터 타입을 처리하는 자체 Auto Annotation 플랫폼으로 고품질 AI 학습 데이터를 효율적으로 구축합니다.",
    imageSrc: "/business/AIData/thumbnail_home.png",
    imageSrcDetail: "/business/AIData/thumbnail_business.png",
    projects: [
      {
        id: "mmustai-auto-labeling",
        title: "MMustAI 오토 라벨링 플랫폼",
        description: "AI 기반 자동 객체 라벨링 및 합성 데이터 생성 플랫폼",
        date: "2025-12",
        overview:
          "이미지 데이터를 업로드하면 AI 모델을 활용해 객체를 자동으로 탐지하고 라벨을 생성하는 오토 라벨링 플랫폼입니다. SAM 기반 세그멘테이션을 통해 객체 Cut-out을 생성하고, 다양한 배경과 데이터 증강을 결합하여 대량의 Synthetic 데이터셋을 자동 생성할 수 있습니다. 웹 기반 인터페이스를 통해 라벨 검수, 수정, 데이터셋 관리 및 AI 학습용 포맷(YOLO/COCO)으로 데이터 내보내기를 지원합니다.",
        image: "/business/project/AI_data/segmentation.png",
        // 개요 흐름 순서: 세그멘테이션 → 오토 라벨링 → SAM Cut-out → 합성 결과 → 검수·관리 → 수기 라벨링
        images: [
          "/business/project/AI_data/segmentation.png",
          "/business/project/AI_data/auto-labeling.png",
          "/business/project/AI_data/sam-cutout.png",
          "/business/project/AI_data/synthetic-result.png",
          "/business/project/AI_data/project-dashboard.png",
          "/business/project/AI_data/manual-labeling.png",
        ],
        technologies: [
          "YOLO",
          "Segment Anything (SAM)",
          "OpenCV.js",
          "React",
          "Canvas",
          "Synthetic Data",
        ],
        results: [
          "AI 기반 자동 객체 탐지 및 라벨 생성 기능 개발",
          "세그멘테이션 기반 Cut-out 객체 라이브러리 구축",
          "Synthetic 데이터 자동 생성 및 데이터 증강 파이프라인 구축",
        ],
      },
    ],
  },
  {
    id: "hd-map",
    title: "고정밀 지도",
    titleEn: "HD Map",
    description: "정밀 3D 공간 데이터로<br /> 자율주행의 정확도를 완성합니다.",
    overview:
      "LiDAR·GPS·카메라 센서를 융합해 자율주행에 필요한 정밀도의 3D 공간 정보를 구축합니다. 실시간 갱신과 글로벌 표준 포맷을 지원합니다.",
    imageSrc: "/business/hdmap/thumbnail_home.png",
    imageSrcDetail: "/business/hdmap/thumbnail_business.png",
    projects: [
      {
        id: "urban-hdmap",
        title: "자율 농작업 3D 경로 생성 지원 서비스",
        description:
          "농지 포인트클라우드 기반 정밀 지도 생성 및 농작업 경로 생성/검증 서비스",
        date: "2025-10",
        overview:
          "드론·LiDAR 기반으로 수집한 농지 포인트클라우드 데이터를 처리하여 cm급 정밀도의 농업 HD Map을 구축하고, 농기계 자율 작업을 위한 경로 생성 및 검증 기능을 제공하는 서비스입니다. 포인트클라우드 전처리, 3D 타일 변환, 웹 기반 시각화 및 작업 경로 편집 기능을 통해 농작업 자동화를 지원합니다.",
        image: "/business/project/hdmap/1.png",
        images: [
          "/business/project/hdmap/1.png",
          "/business/project/hdmap/2.png",
          "/business/project/hdmap/3.png",
        ],
        technologies: [
          "LiDAR",
          "Point Cloud",
          "PDAL",
          "Three.js",
          "Cesium",
          "3D Tiles",
        ],
        results: [
          "농지 포인트클라우드 기반 HD Map 구축",
          "농기계 작업 경로 자동 생성 시스템 개발",
          "웹 기반 경로 편집 및 시각화 플랫폼 구축",
        ],
      },
    ],
  },
  {
    id: "smart-safety",
    title: "스마트 안전 관리 시스템",
    titleEn: "Smart Safety System",
    description: "IoT 센서 기반 실시간<br /> 위험 감지 및 대응 플랫폼.",
    overview:
      "IoT 센서와 AI를 결합하여 시설물 및 생활 환경의 위험 요소를 실시간으로 감지하고 즉각 대응할 수 있는 통합 안전 관리 솔루션을 제공합니다.",
    imageSrc: "/business/smartSafty/thumbnail_home.png",
    imageSrcDetail: "/business/smartSafty/thumbnail_business.png",
    projects: [],
  },
  {
    id: "healthcare",
    title: "스마트 헬스케어 플랫폼",
    titleEn: "Smart Healthcare",
    description: "지속 가능한 건강 관리와<br /> 데이터 기반 의료 솔루션.",
    overview:
      "웨어러블 기기 데이터와 AI를 연결하여 개인 맞춤형 건강 관리 서비스를 제공합니다. 실시간 생체 데이터 분석으로 예방적 의료를 실현합니다.",
    imageSrc: "/business/smartHealth/thumbnail_home.png",
    imageSrcDetail: "/business/smartHealth/thumbnail_business.png",
    projects: [],
  },
  {
    id: "digital-twin",
    title: "디지털 트윈",
    titleEn: "Digital Twin",
    description: "현실을 복제한 가상 시뮬레이션<br /> 기반 예측 시스템.",
    overview:
      "현실 환경을 가상 공간에 정밀 복제하여 시뮬레이션·예측·최적화를 수행합니다. 도시·산업·농업 등 다양한 분야에 적용 가능합니다.",
    imageSrc: "/business/digitalTwin/thumbnail_home.png",
    imageSrcDetail: "/business/digitalTwin/thumbnail_business.png",
    projects: [],
  },
  {
    id: "autonomous",
    title: "차량용 SW 검증 시스템",
    titleEn: "Autonomous Driving",
    description:
      "센서·AI 기반의<br /> 안전하고 지능적인 주행 기술 관리 플랫폼.",
    overview:
      "LiDAR, 카메라, RADAR 등 다양한 센서 데이터를 융합하여 자율주행 환경을 구축합니다. 실시간 모니터링 및 경로 최적화 솔루션을 제공합니다.",
    imageSrc: "/business/autoDriving/thumbnail_home.png",
    imageSrcDetail: "/business/autoDriving/thumbnail_business.png",
    projects: [
      {
        id: "adaptive-autosar-sil-simulation",
        title:
          "Adaptive AUTOSAR SIL 검증용 가상 신호 생성기 및 Android IVI 앱 개발",
        description:
          "가상 주행 신호 생성기와 Android IVI 앱을 연동한 E2E 자율주행 SIL 검증 솔루션",
        date: "2025-09",
        overview:
          "한국자동차연구원(KATECH)의 Service Creator 환경과 연동하여 Adaptive AUTOSAR 기반 어플리케이션의 SIL(Software-in-the-Loop) 검증에 필요한 차량 신호를 생성합니다. TCP/IP 소켓 통신과 멀티스레딩 기술을 활용해 10ms 단위의 고빈도 데이터를 실시간 송수신하며, GUI에서 JSON 스키마를 동적으로 편집해 주행 시나리오를 즉시 시뮬레이션할 수 있습니다. 생성된 신호는 Android IVI 앱으로 수신되어 차량 상태 모니터링 및 운전 패턴 분석 환경을 구성합니다.",
        image: "/business/project/ecoDrive/2.png",
        images: [
          "/business/project/ecoDrive/1.png",
          "/business/project/ecoDrive/2.png",
          "/business/project/ecoDrive/3.png",
          "/business/project/ecoDrive/4.png",
          "/business/project/ecoDrive/5.png",
        ],
        technologies: [
          "Android (Kotlin)",
          "Jetpack Compose",
          "Python",
          "Java",
          "TCP/IP Socket",
          "AIDL (IPC)",
          "Multi-threading",
          "Docker",
          "JSON Schema",
        ],
        results: [
          "가상 데이터 기반 Android IVI 앱 E2E 검증 환경 구축",
          "SO_KEEPALIVE 및 멀티스레드 엔진으로 10ms 주기 내 데이터 유실률 0% 달성",
          "급가속·급감속 등 16종 운전 시나리오 알고리즘 탑재",
          "160 DPI ~ 480 DPI IVI 디스플레이 대응 가변 레이아웃 구현",
        ],
      },
      {
        id: "ivi-connected-app",
        title: "IVI-Connected-App",
        description: "체감형 영상 연동 차량 액추에이터 제어 애플리케이션",
        date: "2025-08",
        overview:
          "차량 내 IVI 환경에서 사용자가 체감형 영상을 손쉽게 검색, 다운로드, 재생, 제어할 수 있는 안드로이드 기반 앱 및 영상 관리 클라우드 서버 구축.",
        image: "/business/project/IVIConnected/main.png",
        images: [
          "/business/project/IVIConnected/1.png",
          "/business/project/IVIConnected/2.png",
          "/business/project/IVIConnected/3.png",
          "/business/project/IVIConnected/4.png",
          "/business/project/IVIConnected/5.png",
          "/business/project/IVIConnected/6.png",
          "/business/project/IVIConnected/7.png",
          "/business/project/IVIConnected/8.png",
          "/business/project/IVIConnected/9.png",
        ],
        technologies: ["AIDL", "Jetpack Compoase", "Cloud"],
        results: [
          "Cloud–IVI–VC 3-way 연동 기반 실시간 차량 제어 시스템 구축",
          "영상–차량 액추에이터 동기화 오차 ±100ms 이하 달성",
          "차량 액추에이터 연동 체감형 영상 콘텐츠 3편 제작",
        ],
      },
    ],
  },
];

// 홈 로봇 섹션(OurRobotics) 제품 데이터
export interface RobotProduct {
  id: string; // 상세 페이지 탭 id (/robotics?tab=id)
  name: string; // 영문 분류명: 배경 워드마크, 탭에 사용
  // 한글 타이틀: highlight는 다른 섹션 타이틀처럼 메인 컬러·굵게 강조 ("데이터로 설계하는 기술" 패턴)
  nameKo: { highlight: string; rest: string };
  model: string; // 제조사 포함 모델명: 이미지 대체 텍스트
  modelName: string; // 화면에 보이는 모델명: 오른쪽 빨간 라벨
  image: string;
  headline: string[]; // 화면 줄 단위
  description: string[]; // 화면 줄 단위
}

export const robotProducts: RobotProduct[] = [
  {
    id: "tron2",
    name: "Multi-Form",
    nameKo: { highlight: "멀티폼", rest: " 로봇" },
    model: "LimX TRON 2",
    modelName: "TRON 2",
    image: "/business/robotics/tron2.webp",
    headline: ["하나의 플랫폼,", "세 가지 형태."],
    description: [
      "듀얼 암, 휠 레그, 이족 보행을",
      "자유롭게 전환하는 로봇입니다.",
    ],
  },
  {
    id: "oli",
    name: "Humanoid",
    nameKo: { highlight: "휴머노이드", rest: " 로봇" },
    model: "LimX Oli",
    modelName: "OLI",
    image: "/business/robotics/oli.webp",
    headline: ["사람의 스케일로,", "사람처럼 움직이다."],
    description: [
      "사람과 같은 스케일의 몸체로 보행, 조작,",
      "상호작용하는 플랫폼입니다.",
    ],
  },
];

// 홈 Our Smart Glasses 섹션 (components/home/OurSmartGlasses.tsx)
// 문구는 회의록 기준 요약. 스펙 수치는 제조사 공식 자료 확인 후에만 추가한다.
// A03은 의료 효능(시력 개선·교정)으로 읽히지 않게 "습관 관리" 수준으로 쓴다.
export interface GlassProduct {
  id: string; // 상세 페이지 탭 id (/smart-glasses?tab=id)
  name: string; // 모델명: 제목·썸네일에 사용
  category: string; // 제품 분류: 상세 페이지 설명용, 홈에서는 이미지 대체 텍스트에만 사용
  image: string; // 1600x900 투명 배경, 같은 3/4 측면 각도로 통일
  description: string[]; // 화면에 보일 줄 단위
  device?: boolean; // 안경이 아닌 함께 쓰는 기기 → 썸네일 줄에서 구분선 뒤에 표시
}

export const glassProducts: GlassProduct[] = [
  {
    id: "v08pro",
    name: "V08 Pro",
    category: "AI 스마트 글라스",
    image: "/business/smartGlasses/v08pro.webp",
    description: ["실시간 번역과 회의 기록을 눈앞에,", "필요한 기능은 맞춤 앱으로 더합니다."],
  },
  {
    id: "ar40c",
    name: "AR40-C",
    category: "AR 디스플레이 글라스",
    image: "/business/smartGlasses/ar40c.webp",
    description: ["PC, 스마트폰, 태블릿에 연결하면", "눈앞에 큰 화면이 펼쳐집니다."],
  },
  {
    id: "ar80c",
    name: "AR80-C",
    category: "AR 디스플레이 글라스",
    image: "/business/smartGlasses/ar80c.webp",
    description: ["투명 렌즈의 연결형 글라스로", "업무와 멀티미디어를 큰 화면에 담습니다."],
  },
  {
    id: "ar10w",
    name: "AR10-W",
    category: "산업용 AR 글라스",
    image: "/business/smartGlasses/ar10w.webp",
    description: ["카메라와 측면 터치로 현장 점검을 돕고,", "고객 요청에 맞춰 기능을 개발합니다."],
  },
  {
    id: "a03",
    name: "A03",
    category: "어린이 습관 관리 글라스",
    image: "/business/smartGlasses/a03.webp",
    description: ["너무 가까이 보거나 자세가 흐트러지면", "렌즈가 흐려져 바른 습관을 돕습니다."],
  },
  {
    id: "foldx86",
    name: "FoldX86",
    category: "접이식 미니 PC",
    image: "/business/smartGlasses/foldx86.webp",
    description: ["AR40-C, AR80-C에 연결해", "어디서나 Windows 환경을 씁니다."],
    device: true,
  },
];
