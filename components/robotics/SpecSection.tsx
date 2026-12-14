import React from "react";
import type { SpecRow } from "@/data/product";

export const PANEL_H3_CLASS = "mb-[18px] text-[20px] font-bold text-normal-text";

function SpecTable({ rows }: { rows: SpecRow[] }) {
  return (
    <table className="w-full table-fixed border-collapse text-[15px]">
      <tbody>
        {rows.map(([label, value]) => (
          <tr
            key={label}
            className="border-b border-[#e6e8ec] align-top dark:border-[#363638]"
          >
            <th
              scope="row"
              className="w-[34%] px-[4px] py-[14px] text-left font-semibold text-description"
            >
              {label}
            </th>
            <td className="px-[4px] py-[14px] text-normal-text">{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// 주요 사양 표 + (있으면) 전체 스펙 펼침 + 출처 (로보틱스 · 스마트 글라스 공용)
export default function SpecSection({
  rows,
  moreRows,
  source,
}: {
  rows: SpecRow[];
  moreRows?: SpecRow[];
  source: string;
}) {
  return (
    <div className="mt-[56px] break-keep">
      <h3 className={PANEL_H3_CLASS}>주요 사양</h3>
      <SpecTable rows={rows} />
      {moreRows && moreRows.length > 0 && (
        <details className="group/spec mt-[4px]">
          <summary className="inline-flex min-h-[44px] cursor-pointer list-none items-center gap-[8px] font-semibold text-normal-text [&::-webkit-details-marker]:hidden">
            전체 스펙 보기
            <span
              aria-hidden
              className="text-[20px] font-normal transition-transform group-open/spec:rotate-45"
            >
              +
            </span>
          </summary>
          <SpecTable rows={moreRows} />
        </details>
      )}
      <p className="mt-[10px] text-[12px] text-description">{source}</p>
    </div>
  );
}
