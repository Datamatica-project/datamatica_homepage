import { glassProducts, robotProducts } from "./index";

// 도입 문의 페이지(/inquiry) 데이터. 폼(클라이언트)과 메일 발송 API(서버)가 같은 목록으로 검증한다.
// 제품 id는 상세 페이지 id(/robotics?tab=tron2, /smart-glasses?tab=v08pro)와 같아서
// 상세 페이지에서 /inquiry?product=<id>로 넘기면 관심 제품이 미리 선택된다.

export const INQUIRY_EMAIL = "support@datamatica.kr";

export interface InquiryProductOption {
  id: string;
  label: string;
}

const OTHER_PRODUCT: InquiryProductOption = {
  id: "other",
  label: "기타 / 아직 정하지 않음",
};

export const INQUIRY_PRODUCT_GROUPS: {
  label: string;
  options: InquiryProductOption[];
}[] = [
  {
    label: "로보틱스",
    options: robotProducts.map((p) => ({
      id: p.id,
      label: `${p.modelName} (${p.nameKo.highlight}${p.nameKo.rest})`,
    })),
  },
  {
    label: "스마트 글라스",
    options: glassProducts.map((p) => ({
      id: p.id,
      label: `${p.name} (${p.category})`,
    })),
  },
  { label: "기타", options: [OTHER_PRODUCT] },
];

const ALL_PRODUCTS = INQUIRY_PRODUCT_GROUPS.flatMap((g) => g.options);

export const findInquiryProduct = (id: string | null | undefined) =>
  ALL_PRODUCTS.find((p) => p.id === id);

export const INQUIRY_TIMELINES = [
  "1개월 이내",
  "3개월 이내",
  "6개월 이내",
  "1년 이내",
  "미정",
] as const;

// 서버 검증과 폼 maxLength가 같은 값을 쓴다
export const INQUIRY_LIMITS = {
  name: 50,
  company: 100,
  email: 254,
  phone: 30,
  quantity: 50,
  message: 5000,
} as const;

export const inquiryHref = (productId?: string) =>
  productId ? `/inquiry?product=${encodeURIComponent(productId)}` : "/inquiry";
