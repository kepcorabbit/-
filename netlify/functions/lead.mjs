// 랜딩페이지 신청서 접수: POST /api/academy/lead
import { leads, json, allLeads, clip } from "../lib/store.mjs";
import { SESSIONS, EXTRA_SESSIONS } from "../lib/config.mjs";

const PURPOSES = ["기술 습득", "취업", "1인샵 창업", "헤드스파 창업", "아직 모르겠음"];

export default async (req) => {
  if (req.method !== "POST") return json({ ok: false, message: "허용되지 않는 요청이에요." }, 405);
  let b;
  try { b = await req.json(); } catch { return json({ ok: false, message: "잘못된 요청이에요." }, 400); }

  // 스팸 봇용 숨김 칸이 채워져 있으면 저장하지 않고 성공처럼 응답
  if (b.website) return json({ ok: true, id: 0 });

  const name = clip(b.name, 30);
  const phone = String(b.phone || "").replace(/\D/g, "");
  const session = String(b.session || "");
  if (name.length < 2) return json({ ok: false, message: "성함을 입력해 주세요." }, 400);
  if (!/^01[016789]\d{7,8}$/.test(phone)) return json({ ok: false, message: "연락처를 010-0000-0000 형식으로 입력해 주세요." }, 400);
  if (!SESSIONS[session] && !EXTRA_SESSIONS[session]) return json({ ok: false, message: "희망 날짜를 다시 선택해 주세요." }, 400);
  if (b.consent !== true) return json({ ok: false, message: "개인정보 수집·이용에 동의해 주세요." }, 400);

  const attr = {};
  if (b.attr && typeof b.attr === "object") {
    for (const [k, v] of Object.entries(b.attr).slice(0, 20)) attr[clip(k, 30)] = clip(v, 300);
  }

  const existing = await allLeads();
  const dup = existing.some((l) => l.phone === phone && l.status !== "cancelled");
  const now = new Date().toISOString();
  const id = Date.now() * 1000 + Math.floor(Math.random() * 1000);
  const lead = {
    id, name, phone, session,
    slot: "", status: "new", note: "",
    purpose: PURPOSES.includes(b.purpose) ? b.purpose : "",
    marketing: !!b.marketing,
    consentAt: now,
    origin: clip(b.origin, 20), variant: clip(b.variant, 20),
    landing: clip(b.landing, 500),
    attr, dup,
    createdAt: now, updatedAt: "", updatedBy: "",
  };
  await leads().setJSON(`lead/${id}`, lead);
  return json({ ok: true, id });
};

export const config = { path: "/api/academy/lead" };
