// 사용자가 입력한 값을 메일 HTML에 넣기 전에 태그로 해석되지 않게 바꾼다.
// (이스케이프하지 않으면 문의 내용에 넣은 <a>, <img>가 메일함에서 그대로 렌더링된다)
const ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (ch) => ENTITIES[ch]);
