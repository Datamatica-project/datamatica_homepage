import { glassProducts, type GlassProduct } from "./index";
import type { ProductFeature, SpecRow } from "./product";

// 스마트 글라스 상세 페이지(/smart-glasses) 데이터.
// 모델명·분류·대표 이미지는 홈과 같은 glassProducts를 쓰고, 여기에는 상세 내용만 둔다.
// 스펙은 SPAEXI 공식 제품 페이지에서 확인된 값만 넣는다 (2026-12-18 목업 기준으로 갱신).
//   · V08 Pro: V08 PRO 공식 페이지 기준 (V08 일반 모델과 다른 제품: 카메라 · 골전도 · 290mAh · 49g)
//   · AR10-W: 새로 생긴 공식 페이지 기준. 얼굴 인식은 쓰지 않고 객체 · 번호판 인식까지만 쓴다.
//     크기(표기 깨짐) · 무게(예상치)는 뺐다. 국내 4G 사용은 실제 유심으로 확인했다.
//   · AR80-C: 해상도 · 크기 · 시력 조절(표기 불일치)과 블루투스(제조사 확인 전)는 뺌
//   · FoldX86: 제조사 보증 기간은 우리 회사의 약속으로 읽힐 수 있어 뺌
// 안경과 기기는 유선 연결. A03은 의료 효능(시력 개선·교정)으로 읽히지 않게 "습관 관리" 수준으로 쓴다.

export type GlassId = "v08pro" | "ar40c" | "ar80c" | "ar10w" | "a03" | "foldx86";

// 탭 id는 주소에 그대로 쓰인다: /smart-glasses?tab=ar40c. 순서는 glassProducts(홈)와 같다.
export const GLASS_TABS = glassProducts.map((p) => ({
  id: p.id as GlassId,
  label: p.name,
}));

const SPAEXI_SOURCE =
  "출처: SPAEXI 공식 제품 페이지 · 사용 환경과 버전에 따라 달라질 수 있습니다.";

// 주요 기능 카드 픽토그램: 24×24 선 아이콘 path (색은 currentColor)
export const GLASS_ICONS = {
  translate: "M3 5h9M7.5 3v2M5 5c.5 3.5 2.5 6 6 7.5M10 5c-.5 3.5-2.5 6-6 7.5M13 21l4-9 4 9M14.4 18h5.2",
  prompt: "M3 4h18v12H3zM12 16v4M8 20h8M7 8h7M7 12h10",
  mic: "M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3",
  assistant: "M4 5h16v11H9l-5 4zM12 7.5l1 2 2 1-2 1-1 2-1-2-2-1 2-1z",
  cube: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9",
  speaker: "M4 9h4l5-4v14l-5-4H4zM16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11",
  camera: "M3 7h4l2-3h6l2 3h4v13H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  sensor: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2",
  plug: "M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4",
  remote: "M3 6h12v10H3zM15 10l6-3v10l-6-3M7 13l2-3 2 2 2-3",
  scan: "M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M9 12h6M12 9v6",
  pin: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  ear: "M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-5.5 1.5M10 9a2 2 0 0 1 4 0",
  bolt: "M13 3 5 14h6l-1 7 8-11h-6z",
  feather: "M20 4c-8 0-14 6-14 14v2M6 18l9-9M10 14h5",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z",
  eye: "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  power: "M12 3v8M7 6.5a7 7 0 1 0 10 0",
  fold: "M12 7 4 5v12l8 2zM12 7l8-2v12l-8 2",
  keyboard: "M3 7h18v10H3zM7 10.5h1M11 10.5h1M15 10.5h1M8 14h8",
} as const;

export interface GlassFunction {
  icon: keyof typeof GLASS_ICONS;
  name: string;
  description: string;
}

interface GlassDetailContent {
  eyebrow: string; // 인트로 위 레드 라벨 (glassProducts의 category는 이미지 대체 텍스트에 씀)
  lead: string;
  description: string;
  features: ProductFeature[];
  functions: GlassFunction[]; // 주요 기능 카드
  functionsNote?: string; // 주요 기능 카드 아래 안내
  devices?: { items: string[]; note: string }; // 연결할 수 있는 기기 (AR 글라스)
  scenes: string[]; // 이런 곳에서 씁니다
  spec: SpecRow[];
  specMore?: SpecRow[];
  source: string;
  withPcCard?: boolean; // AR 글라스 탭 하단: 함께 쓰는 미니 PC 카드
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
      "번역 · 내비게이션 · 발표 원고를 초록색 HUD 자막으로 눈앞에 띄우고, 20MP 카메라와 AI 음성 비서를 갖춘 AI 스마트 글라스입니다. 블루투스로 스마트폰과 연동해 사용합니다.",
    features: [
      { value: 20, unit: "MP", title: "카메라", description: "1200P 영상 · 손떨림 보정" },
      { value: 139, unit: "개", title: "번역 언어", description: "실시간 번역 · 회의록 내보내기" },
      { value: 49, unit: "g", title: "가벼운 무게", description: "TR90 · 마그네슘 합금 프레임" },
      { value: 12, unit: "시간", title: "음악 재생", description: "대기 7일 이상" },
    ],
    functions: [
      { icon: "prompt", name: "HUD 자막", description: "날짜 · 날씨 · 내비 · 번역 · 받아쓰기 · 발표 원고 표시" },
      { icon: "assistant", name: "AI 음성 비서", description: '"Hey glasses"로 불러 질의응답 · 이미지 인식' },
      { icon: "translate", name: "실시간 번역", description: "139개 언어 · 회의록과 녹음 내보내기" },
      { icon: "camera", name: "20MP 카메라", description: "사진 · 영상 · 음성 녹음, 녹화 중 LED 표시" },
      { icon: "ear", name: "오픈형 사운드", description: "골전도 스피커 · 노이즈 감소 듀얼 마이크" },
      { icon: "phone", name: "스마트폰 연동", description: "블루투스로 음악 · 내비게이션 · 전화 받기" },
    ],
    functionsNote:
      "번역은 보통 스마트폰 또는 네트워크 연결이 필요하며, AI 답변은 참고용입니다.",
    scenes: ["출퇴근", "사무 · 회의", "해외 출장 · 여행", "비즈니스 응대", "산업 현장 (맞춤 개발)"],
    spec: [
      ["디스플레이", "초록색 HUD 자막형 (영상 · 게임 표시 불가)"],
      ["카메라", "20MP 소니 센서 · 1200P 30fps 영상 (60fps 지원) · 6축 자이로 손떨림 보정"],
      ["오디오", "골전도 오픈형 스피커 · 노이즈 감소 듀얼 마이크"],
      ["연결", "Bluetooth 5.3 · Wi-Fi 6 듀얼밴드"],
      ["저장 공간", "8GB"],
      ["배터리", "290mAh · Type-C 충전 약 2시간 · 재생 12시간 · 연속 녹화 1시간 · 대기 7일 이상"],
      ["무게 / 방수", "49g / IP44"],
    ],
    specMore: [
      ["크기", "155×45mm"],
      ["소재 · 색상", "TR90 + 마그네슘 합금 · 블랙 / 건메탈 그레이"],
      ["조작", "물리 버튼 2개 (전원 · 녹화 · 촬영 · 이전/다음 · 일시정지) · 터치 · 음성"],
      ["착용감", "안경다리 각도 0~15° 조절 · 실리콘 코받침"],
      ["인증", "CE · FCC"],
      ["옵션", "외장 캡슐 배터리"],
    ],
    source:
      "출처: SPAEXI V08 PRO 공식 제품 페이지 · 화면 해상도 · 시야각 · 밝기는 공식 표기가 없어 확인 중입니다.",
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
    functions: [
      { icon: "cube", name: "3D 영상", description: "2D/3D 전환 버튼으로 3D 콘텐츠 감상" },
      { icon: "speaker", name: "3D 스테레오 사운드", description: "안경다리에 내장된 듀얼 스피커" },
      { icon: "camera", name: "13MP 카메라", description: "버튼 한 번으로 사진 · 영상 촬영" },
      { icon: "sensor", name: "센서 내장", description: "조도 센서 · 6축 자이로스코프" },
      { icon: "plug", name: "케이블 하나로 연결", description: "USB-C 케이블 하나로 꽂으면 바로 사용 (플러그 앤 플레이)" },
    ],
    devices: {
      items: ["스마트폰", "PC", "태블릿", "셋톱박스", "게임기 (호환 기기)"],
      note: "영상은 Type-C DP로 입력되어, USB-C 영상 출력을 지원하는 기기에서 사용할 수 있습니다. 게임기는 호환 기기에 한합니다.",
    },
    scenes: ["영화 감상", "모바일 업무", "여행", "게임", "교육"],
    spec: [
      ["디스플레이", "0.49인치 Micro-OLED · Birdbath 광학"],
      ["해상도 / 주사율", "눈당 1920×1080 / 60–90Hz"],
      ["시야각", "43° (3m 거리 약 120인치)"],
      ["밝기", "3000nits"],
      ["시력 조절", "0 ~ 600도, 좌우 독립"],
      ["연결", "Type-C DP 유선 · 1.5m 케이블"],
      ["무게", "78g"],
    ],
    // 본문의 '400인치' · 다른 모델 FAQ · 자체 OS/앱스토어는 확인 전이라 뺌
    specMore: [
      ["광학 세부", "레진 렌즈 3매 · 아이박스 6mm · 아이 릴리프 12mm · 가상 화면 거리 5m 이상"],
      ["맞춤 렌즈", "난시 · 특수 도수는 맞춤 렌즈 주문 가능"],
      ["오디오", "안경다리 내장 듀얼 스피커 · 3D 스테레오"],
      ["카메라 · 마이크", "13MP 카메라 · 마이크 1개"],
      ["센서", "조도 센서 · 6축 자이로스코프"],
      ["조작", "2D/3D 전환 버튼 (짧게 눌러 음량 조절) · +/− 밝기 버튼"],
      ["크기", "접었을 때 55×58×80mm · 펼쳤을 때 155×175×50mm"],
    ],
    source: SPAEXI_SOURCE,
    withPcCard: true,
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
    functions: [
      { icon: "ear", name: "오픈형 골전도 사운드", description: "귀를 막지 않아 주변 소리도 함께 들림" },
      { icon: "plug", name: "지연 없는 유선 연결", description: "USB-C로 기기에 바로 연결" },
      { icon: "bolt", name: "충전 걱정 없음", description: "연결한 기기에서 전원을 받아 작동" },
      { icon: "feather", name: "가볍고 튼튼한 소재", description: "59g · 실리콘과 티타늄 합금" },
    ],
    devices: {
      items: ["Windows PC", "Android 기기", "Linux 기기", "FoldX86 미니 PC"],
      note: "USB-C로 영상을 출력할 수 있는 기기와 연결합니다.",
    },
    scenes: ["사무 · 디자인", "교육", "출장", "출퇴근", "산업 점검", "야외 작업"],
    spec: [
      ["디스플레이", "양안 풀컬러 웨이브가이드"],
      ["가상 화면", "8m 거리 300인치"],
      ["투과율", "90% 이상"],
      ["연결", "USB-C 유선"],
      ["오디오", "골전도 스피커"],
      ["조작", "터치 버튼"], // 전원 스위치는 안경인지 연결 PC인지 공식 표기가 없어 뺌
      ["무게", "59g"],
    ],
    specMore: [
      ["오디오 세부", "골전도 스피커 · 귀를 막지 않아 주변 소리를 함께 들을 수 있음"],
      ["전원", "연결 기기 또는 외부 Type-C 전원으로 작동 · 충전 중에도 화면 출력 가능"],
      ["소재", "실리콘 · 티타늄 합금"],
    ],
    source: SPAEXI_SOURCE,
    withPcCard: true,
  },
  ar10w: {
    eyebrow: "Industrial · 산업용 글라스",
    lead: "현장에서 보고, 인식하고, 기록하다.",
    description:
      "Android 12로 혼자 작동하는 산업용 스마트 글라스입니다. 4G 통신을 갖춰 스마트폰이나 PC 없이 현장에서 바로 쓸 수 있고, 데이터메티카의 AI 모델과 연계해 현장 점검과 업무 지원 기능을 맞춤 개발할 수 있습니다.",
    features: [
      { value: 70, unit: "인치", title: "풀컬러 가상 화면", description: "3m 거리 기준 · 웨이브가이드" },
      { value: 8, unit: "MP", title: "오토포커스 카메라", description: "화각 75°" },
      { value: "4G", title: "단독 통신", description: "SIM으로 폰 · PC 없이 연결" },
      { value: 32, unit: "°", title: "시야각", description: "854×480 · 60Hz" },
    ],
    functions: [
      { icon: "remote", name: "원격 전문가 지원", description: "영상 통화 중 원격 전문가가 1인칭 화면에 표시해 안내" },
      { icon: "scan", name: "AI 인식", description: "객체 인식 · 오프라인 차량 번호판 인식" },
      { icon: "mic", name: "음성 조작", description: "음성으로 검색 · 메모 · 통화" },
      { icon: "pin", name: "위치 측위", description: "GPS · BeiDou · Galileo · GLONASS" },
      { icon: "code", name: "개방형 SDK", description: "화면 · 카메라 · 센서 · 오디오 · 네트워크 API 제공" },
    ],
    functionsNote:
      "현장에 맞춘 추가 AI 기능은 고객 요구에 따라 데이터메티카가 별도 개발합니다.",
    scenes: ["설비 점검", "전력 · 에너지 유지보수", "물류 피킹 (WMS 연동)", "원격 지도", "야외 긴급 수리", "교육 · 훈련"],
    spec: [
      ["디스플레이", "양안 회절 웨이브가이드 · 풀컬러 854×480 @60Hz"],
      ["시야각", "32° (3m 거리 약 70인치)"],
      ["프로세서 / OS", "MediaTek MT6769 옥타코어 / Android 12"],
      ["메모리", "4GB + 64GB"],
      ["카메라", "8MP 오토포커스 · 화각 75°"],
      ["통신", "4G (Nano SIM) · Wi-Fi 5 듀얼밴드 · Bluetooth 5.1"],
      ["위치 측위", "GPS · BeiDou · Galileo · GLONASS"],
    ],
    specMore: [
      ["센서", "가속도 · 자이로스코프 · 전자 나침반 · 기압계"],
      ["오디오", "스피커 2개 · 마이크 1개"],
      ["조작", "전원 버튼 1개 · 기능 버튼 3개 · 앞뒤 스와이프 터치"],
      ["배터리", "450mAh × 2 · Type-C 고속 충전"],
      ["작동 환경", "-10℃ ~ 50℃ · 습도 80% 미만"],
      ["소재", "ABS"],
    ],
    source: SPAEXI_SOURCE,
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
    functions: [
      { icon: "eye", name: "렌즈 흐림 알림", description: "자세가 흐트러지면 렌즈가 흐려지고 음성 · 진동으로 알림" },
      { icon: "sensor", name: "거리 · 자세 감지", description: "6축 자이로와 거리 센서로 보는 거리와 머리 자세 감지" },
      { icon: "power", name: "자동 전원", description: "안경다리를 펴면 켜지고, 벗으면 절전" },
      { icon: "feather", name: "가볍고 유연한 소재", description: "32.6g · 잘 부러지지 않는 TR90, 아이 얼굴에 맞춘 디자인" },
    ],
    scenes: ["독서", "글쓰기 · 숙제", "온라인 수업", "태블릿 사용"],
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
    // 근시 예방 등 효과 주장 · 블루투스 칩(용도 미설명) · 대기 시간(표기 불일치)은 뺌
    specMore: [
      ["렌즈", "스마트 포깅 렌즈"],
      ["안경다리 소재", "TR90 (반투명)"],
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
      { value: 600, unit: "g", title: "휴대 무게", description: "접으면 길이 16.75cm" },
    ],
    functions: [
      { icon: "fold", name: "접이식 휴대 설계", description: "펼치면 33.5cm, 접으면 16.75cm · 약 600g" },
      { icon: "keyboard", name: "키보드 · 터치패드 일체형", description: "65키 키보드와 터치패드 내장" },
      { icon: "plug", name: "AR 글라스 연결", description: "AR 글라스와 유선으로 연결해 모니터 없이 작업" },
    ],
    scenes: ["사무 · 문서 작업", "교육", "출장 · 여행", "산업 현장", "엔터테인먼트"],
    spec: [
      ["CPU / OS", "Intel Celeron / Windows"],
      ["메모리 · 저장", "8GB + 128GB (4GB · 64GB 구성도 있음)"],
      ["무선", "Wi-Fi 5.0 · Bluetooth 4.2"],
      ["입력", "65키 키보드 + 터치패드"],
      ["배터리", "8000mAh · 연속 사용 2~3시간"],
      ["크기 / 무게", "펼치면 33.5cm · 접으면 16.75cm · 두께 1.3~2.6cm / 약 600g"],
    ],
    specMore: [["방열", "방열구 3개 · 팬형과 무팬형 구성이 있음"]],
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
