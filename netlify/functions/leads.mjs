// 관리자: GET /api/academy/leads (목록), PATCH /api/academy/leads/:id (상태·확정 회차·메모 수정)
import { leads, json, allLeads, checkAdmin, clip } from "../lib/store.mjs";
import { SESSIONS, STATUSES } from "../lib/config.mjs";

export default async (req, context) => {
  const auth = checkAdmin(req);
  if (!auth.ok) return json({ ok: false, message: auth.message }, auth.status);

  const id = context.params?.id;
  if (req.method === "GET" && !id) {
    const data = (await allLeads()).sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
    return json({ ok: true, data, serverTime: new Date().toISOString() });
  }

  if (req.method === "PATCH" && id) {
    if (!/^\d+$/.test(id)) return json({ ok: false, message: "잘못된 번호예요." }, 400);
    const store = leads();
    const key = `lead/${id}`;
    const lead = await store.get(key, { type: "json" });
    if (!lead) return json({ ok: false, message: "신청을 찾을 수 없어요." }, 404);
    let b;
    try { b = await req.json(); } catch { return json({ ok: false, message: "잘못된 요청이에요." }, 400); }
    if ("status" in b) {
      if (!STATUSES.includes(b.status)) return json({ ok: false, message: "알 수 없는 상태예요." }, 400);
      lead.status = b.status;
    }
    if ("slot" in b) {
      if (b.slot !== "" && !SESSIONS[b.slot]) return json({ ok: false, message: "알 수 없는 회차예요." }, 400);
      lead.slot = b.slot;
    }
    if ("note" in b) lead.note = clip(b.note, 1000);
    lead.updatedAt = new Date().toISOString();
    lead.updatedBy = auth.name;
    await store.setJSON(key, lead);
    return json({ ok: true, lead });
  }

  return json({ ok: false, message: "허용되지 않는 요청이에요." }, 405);
};

export const config = { path: ["/api/academy/leads", "/api/academy/leads/:id"] };
