import { getStore } from "@netlify/blobs";
import { timingSafeEqual } from "node:crypto";

export const leads = () => getStore({ name: "academy-leads", consistency: "strong" });

export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

export async function allLeads() {
  const store = leads();
  const { blobs } = await store.list({ prefix: "lead/" });
  const rows = await Promise.all(blobs.map((b) => store.get(b.key, { type: "json" })));
  return rows.filter(Boolean);
}

// 관리자 비밀번호: Netlify 환경 변수 ADMIN_PASSWORD
export function checkAdmin(req) {
  const want = process.env.ADMIN_PASSWORD || "";
  if (!want) return { ok: false, status: 500, message: "관리자 비밀번호(ADMIN_PASSWORD)가 아직 설정되지 않았어요." };
  const got = req.headers.get("x-admin-password") || "";
  const a = Buffer.from(got), b = Buffer.from(want);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return { ok: false, status: 401, message: "비밀번호가 올바르지 않습니다." };
  let name = "";
  try { name = decodeURIComponent(req.headers.get("x-admin-name") || "").slice(0, 30); } catch {}
  return { ok: true, name: name || "관리자" };
}

export const clip = (v, n) => String(v ?? "").trim().slice(0, n);
