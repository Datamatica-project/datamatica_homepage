// 제품 상세 페이지(로보틱스 · 스마트 글라스) 공용 타입

// 큰 숫자형 특징 한 칸
export interface ProductFeature {
  value: number | string; // 정수(number)면 0부터 올라가는 효과가 붙는다. 범위·소수·글자는 string
  unit?: string;
  title: string;
  description: string;
}

export type SpecRow = [label: string, value: string];
