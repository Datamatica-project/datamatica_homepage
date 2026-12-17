import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";
import {
  INQUIRY_EMAIL,
  INQUIRY_LIMITS,
  INQUIRY_TIMELINES,
  findInquiryProduct,
} from "@/data/inquiry";
import { escapeHtml } from "@/lib/escapeHtml";

const resend = new Resend(process.env.RESEND_API_KEY);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Field = keyof typeof INQUIRY_LIMITS;

// 문자열이 아니면 빈 값으로 보고, 앞뒤 공백을 지운다
const readText = (body: Record<string, unknown>, key: string) =>
  typeof body[key] === "string" ? (body[key] as string).trim() : "";

const badRequest = (error: string) =>
  NextResponse.json({ error }, { status: 400 });

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as Record<
    string,
    unknown
  > | null;
  if (!body || typeof body !== "object") return badRequest("잘못된 요청입니다.");

  // 화면에 보이지 않는 필드(허니팟)가 채워져 있으면 봇으로 보고, 성공한 것처럼 응답만 한다
  if (readText(body, "website")) return NextResponse.json({ ok: true });

  const values = {
    name: readText(body, "name"),
    company: readText(body, "company"),
    email: readText(body, "email"),
    phone: readText(body, "phone"),
    quantity: readText(body, "quantity"),
    message: readText(body, "message"),
  } satisfies Record<Field, string>;
  const product = findInquiryProduct(readText(body, "product"));
  const timeline = readText(body, "timeline");

  if (!values.name || !values.company || !values.email || !values.message || !product)
    return badRequest("필수 항목이 누락되었습니다.");
  if (body.agree !== true) return badRequest("개인정보 수집·이용 동의가 필요합니다.");
  if (!EMAIL_PATTERN.test(values.email)) return badRequest("이메일 형식이 올바르지 않습니다.");
  if (timeline && !(INQUIRY_TIMELINES as readonly string[]).includes(timeline))
    return badRequest("도입 희망 시기 값이 올바르지 않습니다.");
  const tooLong = (Object.keys(values) as Field[]).find(
    (key) => values[key].length > INQUIRY_LIMITS[key]
  );
  if (tooLong) return badRequest("입력 길이가 너무 깁니다.");

  const rows: [string, string][] = [
    ["관심 제품", product.label],
    ["회사/기관", values.company],
    ["이름", values.name],
    ["이메일", values.email],
    ["연락처", values.phone || "-"],
    ["도입 수량", values.quantity || "-"],
    ["도입 시기", timeline || "-"],
    ["문의 내용", values.message],
  ];

  // 메일 제목은 HTML이 아니라 헤더라서 이스케이프 대신 줄바꿈만 막는다
  const subject = `[도입 문의] ${values.company} · ${product.label}`.replace(
    /[\r\n]+/g,
    " "
  );

  const { error } = await resend.emails.send({
    from: `DataMatica 도입 문의 <${INQUIRY_EMAIL}>`,
    to: INQUIRY_EMAIL,
    replyTo: values.email,
    subject,
    html: `
      <div style="font-family: sans-serif; max-width: 640px; margin: 0 auto;">
        <h2 style="color: #121212;">새 도입 문의가 도착했습니다</h2>
        <table style="width: 100%; border-collapse: collapse;">
          ${rows
            .map(
              ([label, value]) => `
          <tr>
            <td style="padding: 12px; background: #f6f7f9; font-weight: bold; width: 110px; vertical-align: top;">${label}</td>
            <td style="padding: 12px; border-bottom: 1px solid #e5e5e5; white-space: pre-wrap;">${escapeHtml(value)}</td>
          </tr>`
            )
            .join("")}
        </table>
      </div>
    `,
  });

  if (error) {
    console.error("[inquiry] Resend error:", error);
    return NextResponse.json(
      { error: "메일 전송에 실패했습니다." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
