// 메인 페이지에서 3D 인트로 다음에 오는 첫 섹션.
// NEXT 버튼, GNB "홈", GNB 배경 불투명 전환이 모두 이 섹션을 기준으로 동작한다.
export const FIRST_SECTION_ID = "section-robotics";

// 고정 GNB 높이(Gnb.tsx h-[64px]). 섹션으로 스크롤할 때 이만큼 덜 내려가 GNB에 가리지 않게 한다.
export const GNB_HEIGHT = 64;

// 3D 인트로가 끝날 때 덮이는 오버레이 색 = 로보틱스 섹션 상단 벽 색.
// 두 값이 같아야 인트로 → 로보틱스 사이에 색 경계가 생기지 않는다.
export const INTRO_WALL_COLOR = { light: "#d3d7dd", dark: "#101216" };
