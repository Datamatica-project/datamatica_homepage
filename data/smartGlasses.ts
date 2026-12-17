import { glassProducts, type GlassProduct } from "./index";
import type { ProductFeature, SpecRow } from "./product";

// 스마트 글라스 상세 페이지(/smart-glasses) 데이터.
// 모델명·분류·대표 이미지는 홈과 같은 glassProducts를 쓰고, 여기에는 상세 내용만 둔다.
// 스펙은 SPAEXI 공식 제품 페이지에서 확인된 값만 넣는다 (2026-12-14 확인).
//   · V08 Pro: 공식 사이트에는 'V08'만 있어 V08 기준 (출처 문구에 밝힘)
//   · AR10-W: 공식 사이트에 페이지가 없어 제조사 제품 사양서(G10, 2026-12-14 수령) 기준. G10 = AR10-W (사용자 확인)
//   · AR80-C: 해상도 표기가 페이지마다 달라 뺌
// 안경과 기기는 유선 연결. A03은 의료 효능(시력 개선·교정)으로 읽히지 않게 "습관 관리" 수준으로 쓴다.

export type GlassId = "v08pro" | "ar40c" | "ar80c" | "ar10w" | "a03" | "foldx86";

// 탭 id는 주소에 그대로 쓰인다: /smart-glasses?tab=ar40c. 순서는 glassProducts(홈)와 같다.
export const GLASS_TABS = glassProducts.map((p) => ({
  id: p.id as GlassId,
  label: p.name,
}));

const SPAEXI_SOURCE =
  "출처: SPAEXI 공식 제품 페이지 · 사용 환경과 버전에 따라 달라질 수 있습니다.";

interface GlassDetailContent {
  eyebrow: string; // 인트로 위 레드 라벨 (glassProducts의 category는 이미지 대체 텍스트에 씀)
  lead: string;
  description: string;
  features: ProductFeature[];
  spec?: SpecRow[];
  specMore?: SpecRow[];
  source?: string;
  usesNote?: string; // 활용 분야 카드 아래 안내 (extra: "uses")
  // 탭별 추가 블록: AR 글라스 → 함께 쓰는 미니 PC 카드, 산업용 → 활용 분야 카드
  extra?: "pcCard" | "uses";
}

// description은 홈용(줄 단위 배열) 대신 상세용 문장으로 바꿔 쓴다
export type GlassDetail = Omit<GlassProduct, "id" | "description"> & {
  id: GlassId;
} & GlassDetailContent;

const DETAILS: Record<GlassId, GlassDetailContent> = {
  v08pro: {
    eyebrow: "AI Smart Glasses · AI 스마트 글라스",
    lead: "말을 옮기고, 회의를 기록하다.",
    description:
      "실시간 양방향 번역, 회의 받아쓰기와 회의록, 발표 프롬프트를 렌즈 위에 띄우는 AI 스마트 글라스입니다. 별도 기기 없이 모바일 앱으로 제어합니다.",
    features: [
      { value: 26, unit: "°", title: "웨이브가이드 디스플레이", description: "양안 마이크로 LED · 시야각 26°" },
      { value: 2000, unit: "nit", title: "밝은 화면", description: "최대 2000nit, 밝기 조절 지원" },
      { value: 18, unit: "h+", title: "긴 사용 시간", description: "일반 사용 기준 18시간 이상" },
      { value: 38, unit: "g", title: "가벼운 무게", description: "안경 기준 38g 미만" },
    ],
    spec: [
      ["디스플레이", "양안 모노크롬 Micro LED · 회절 광도파로"],
      ["해상도 / 시야각", "600×300 / 26°"],
      ["밝기", "최대 2000nit (조절 가능)"],
      ["도수 렌즈", "0 ~ -7D 맞춤 제작"],
      ["배터리", "200mAh · 일반 사용 18시간 이상, 대기 약 3일"],
      ["무게", "안경 38g 미만"],
      ["연결", "Bluetooth 5.3 + BLE · Type-C 충전"],
    ],
    specMore: [
      ["앱", "Android 10.0 이상"],
      ["작동 온도", "-20℃ ~ 60℃"],
      ["구성품", "적외선 스마트 펜 (발표 페이지 넘김 · 레이저 포인터)"],
    ],
    source: "출처: SPAEXI V08 공식 스펙 · V08 Pro 세부 사양은 제조사 확인 중입니다.",
  },
  ar40c: {
    eyebrow: "AR Display · 대화면 AR 글라스",
    lead: "눈앞에 펼쳐지는 나만의 대화면.",
    description:
      "Micro-OLED와 버드배스 광학으로 눈마다 1080p 화면을 띄웁니다. PC · 스마트폰 · 태블릿에 유선으로 연결하면 3m 앞 약 120인치 크기의 가상 화면이 펼쳐지고, 좌우 시력도 따로 맞출 수 있습니다.",
    features: [
      { value: 120, unit: "인치", title: "대화면 가상 디스플레이", description: "3m 거리 기준" },
      { value: 1080, unit: "p", title: "선명한 화면", description: "눈당 1920×1080 · 최대 90Hz" },
      { value: 3000, unit: "nits", title: "밝은 화면", description: "Micro-OLED 최대 밝기" },
      { value: "0–600", unit: "도", title: "시력 조절", description: "좌우 독립 조절" },
    ],
    spec: [
      ["디스플레이", "0.49인치 Micro-OLED · Birdbath 광학"],
      ["해상도 / 주사율", "눈당 1920×1080 / 60–90Hz"],
      ["시야각", "43° (3m 거리 약 120인치)"],
      ["밝기", "3000nits"],
      ["시력 조절", "0 ~ 600도, 좌우 독립"],
      ["연결", "Type-C DP 유선 · 1.5m 케이블"],
      ["무게", "78g"],
    ],
    source: SPAEXI_SOURCE,
    extra: "pcCard",
  },
  ar80c: {
    eyebrow: "AR Display · 웨이브가이드 AR 글라스",
    lead: "주변을 보면서, 화면도 함께.",
    description:
      "투과율 90% 이상의 풀컬러 웨이브가이드로 주변을 그대로 보면서 화면을 함께 띄웁니다. 59g의 가벼운 무게에 골전도 스피커를 갖췄고, USB-C 유선으로 연결합니다.",
    features: [
      { value: 300, unit: "인치", title: "대화면 가상 디스플레이", description: "8m 거리 기준" },
      { value: 90, unit: "%+", title: "높은 투과율", description: "주변을 보면서 화면 확인" },
      { value: 59, unit: "g", title: "가벼운 착용감", description: "순수 무게 기준" },
      { value: "골전도", title: "오픈형 사운드", description: "귀를 막지 않는 골전도 스피커" },
    ],
    spec: [
      ["디스플레이", "양안 풀컬러 웨이브가이드"],
      ["가상 화면", "8m 거리 300인치"],
      ["투과율", "90% 이상"],
      ["연결", "USB-C 유선"],
      ["오디오", "골전도 스피커"],
      ["조작", "터치 버튼 · 전원 스위치"],
      ["무게", "59g"],
    ],
    source: SPAEXI_SOURCE,
    extra: "pcCard",
  },
  ar10w: {
    eyebrow: "Industrial · 산업용 글라스",
    lead: "현장에서 보고, 인식하고, 기록하다.",
    description:
      "정면 카메라와 안경다리 터치 조작을 갖춘 산업용 스마트 글라스입니다. 데이터메티카의 AI 모델과 연계해 현장 점검과 업무 지원 기능을 맞춤 개발할 수 있습니다.",
    features: [
      { value: 70, unit: "인치", title: "대화면 가상 디스플레이", description: "3m 거리 기준 · 풀컬러 웨이브가이드" },
      { value: 8, unit: "MP", title: "현장 촬영 · 인식", description: "오토포커스 · 화각 75°" },
      { value: "LTE", title: "단독 통신", description: "자체 Android 12 · Wi-Fi 5 · GPS" },
      { value: "맞춤", title: "현장 기능 개발", description: "데이터메티카 AI 모델과 연동" },
    ],
    spec: [
      ["디스플레이", "양안 회절 웨이브가이드 · 854×480 풀컬러 60Hz · 시야각 32°"],
      ["카메라", "8MP · 오토포커스 · 화각 75°"],
      ["플랫폼", "MediaTek MT6769 · 4GB + 64GB · Android 12"],
      ["통신", "LTE (Nano SIM) · Wi-Fi 5 · Bluetooth 5.1"],
      ["위치 · 센서", "GPS/Beidou/Galileo/GLONASS · 가속도 · 자이로 · 전자 나침반 · 기압"],
      ["조작", "전원 키 + 기능 키 3개 · 안경다리 앞뒤 스와이프"],
      ["배터리 · 단자", "450mAh × 2 · Type-C (충전 · 데이터)"],
      ["무게", "약 135g (예상)"],
    ],
    specMore: [
      ["크기", "펼침 201.5×167.5×79.5mm / 접음 70×165.7×79.5mm"],
      ["작동 환경", "-10℃ ~ 55℃ · 습도 80% 미만"],
      ["오디오", "스피커 2개 · 마이크 1개"],
    ],
    source:
      "출처: SPAEXI G10(AR10-W) 제품 사양서 · 무게는 제조사 예상치이며, 사용 환경과 버전에 따라 달라질 수 있습니다.",
    usesNote: "객체 인식 등 AI 기능은 고객 요구에 따라 별도 개발합니다.",
    extra: "uses",
  },
  a03: {
    eyebrow: "Kids · KCG 시리즈 Ⅰ",
    lead: "자세가 흐트러지면 렌즈가 흐려집니다.",
    description:
      "책이나 화면을 너무 가까이 보거나 고개를 기울이면 렌즈가 자동으로 흐려져 바른 자세로 돌아오도록 돕습니다. 자세를 바로 하면 렌즈는 다시 맑아집니다.",
    features: [
      { value: 25, unit: "cm", title: "거리 감지", description: "책·화면과 25cm 미만이면 작동" },
      { value: 6, unit: "축", title: "자세 감지", description: "6축 자이로로 기울기 인식" },
      { value: "32.6", unit: "g", title: "가벼운 무게", description: "아이가 하루 종일 쓰기 편하게" },
      { value: "6–15", unit: "세", title: "권장 연령", description: "6~15세 학생 대상" },
    ],
    spec: [
      ["권장 연령", "6~15세"],
      ["감지 방식", "6축 자이로스코프 + 거리 센서"],
      ["작동 조건", "책·화면과 25cm 미만 · 과도한 고개 기울임 · 책상에 엎드려 옆을 보는 자세"],
      ["알림", "렌즈 흐림 + 음성 · 진동"],
      ["무게", "32.6g"],
      ["배터리 · 충전", "80mAh · 자석 충전 약 1.5시간"],
      ["사용 시간", "약 20~40시간"],
      ["방수", "IP64 생활 방수 (물에 담그거나 샤워 중 사용 불가)"],
      ["전원", "안경다리를 펴면 켜지고 접으면 꺼짐 · 앱 연결 불필요"],
    ],
    source:
      "출처: SPAEXI A03 (KCG 시리즈 Ⅰ) 공식 제품 페이지 · 바른 시청 습관을 돕는 보조 기기입니다.",
  },
  foldx86: {
    eyebrow: "Mini PC · 함께 쓰는 기기",
    lead: "접이식 키보드 안에 담은 PC.",
    description:
      "키보드를 펼치면 바로 Windows PC가 됩니다. AR 글라스와 유선으로 연결하면 모니터 없이도 어디서든 업무 환경이 펼쳐집니다.",
    features: [
      { value: 8, unit: "GB", title: "메모리", description: "4GB 구성도 있음" },
      { value: 128, unit: "GB", title: "저장 공간", description: "64GB 구성도 있음" },
      { value: 8000, unit: "mAh", title: "내장 배터리", description: "연속 사용 2~3시간" },
      { value: 600, unit: "g", title: "휴대 무게", description: "접었을 때 167×104×26mm" },
    ],
    spec: [
      ["CPU / OS", "Intel Celeron / Windows"],
      ["메모리 · 저장", "8GB + 128GB (4GB · 64GB 구성도 있음)"],
      ["무선", "Wi-Fi 5.0 · Bluetooth 4.2"],
      ["입력", "65키 키보드 + 터치패드"],
      ["배터리", "8000mAh · 연속 사용 2~3시간"],
      ["크기 / 무게", "접었을 때 167×104×26mm / 약 600g"],
    ],
    source: `${SPAEXI_SOURCE} 배터리 · 키보드 · 크기 · 무게는 시리즈 공통 사양 기준입니다.`,
  },
};

export const getGlassDetail = (id: GlassId): GlassDetail => {
  const product = glassProducts.find((p) => p.id === id);
  if (!product) throw new Error(`glassProducts에 없는 제품: ${id}`);
  return { ...product, id, ...DETAILS[id] };
};

// AR 글라스 탭 하단 "함께 쓰는 기기" 카드 문구
export const PC_CARD_TEXT =
  "AR 글라스와 유선으로 연결하면 모니터 없이 어디서든 Windows 업무 환경이 펼쳐집니다.";

// 산업용(AR10-W) 활용 분야. icon = 24×24 선 아이콘 path
export const glassUses = [
  {
    name: "설비 점검",
    description: "점검 항목을 눈앞에 띄우고 결과를 바로 기록",
    icon: "M9 3h6v3H9zM7 4.5H5V21h14V4.5h-2M8.5 12.5l2 2 4-4M8.5 17.5h7",
  },
  {
    name: "물류 · 재고",
    description: "물품을 인식해 위치와 수량 확인",
    icon: "M3 7.5 12 3l9 4.5-9 4.5zM3 7.5v9L12 21l9-4.5v-9M12 12v9",
  },
  {
    name: "보안 · 순찰",
    description: "순찰 경로의 이상 상황 기록",
    icon: "M12 3l8 3v6c0 4.8-3.4 8-8 9-4.6-1-8-4.2-8-9V6zM9 12l2 2 4-4",
  },
  {
    name: "교육 · 매뉴얼",
    description: "작업 순서를 단계별로 안내",
    icon: "M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z",
  },
];

// 공통 하단 "맞춤 소프트웨어 개발" 카드. tabs = 이 카드를 강조할 탭 (맞는 카드가 없는 탭에서는 섹션을 숨김)
export const glassDevCards: {
  tag: string;
  name: string;
  description: string;
  tabs: GlassId[];
}[] = [
  { tag: "AI Glasses", name: "AI 글라스", description: "번역 · 기록 · 맞춤 애플리케이션 개발", tabs: ["v08pro"] },
  { tag: "AR Display", name: "AR 글라스", description: "전용 업무 시스템 · 서비스 연동", tabs: ["ar40c", "ar80c"] },
  { tag: "Industrial", name: "산업용 글라스", description: "AI 객체 탐지 · 영상 분석 · 현장 업무 지원", tabs: ["ar10w"] },
];
