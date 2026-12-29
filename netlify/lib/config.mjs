// ── 회차 설정 ─────────────────────────────────────────────
// 새 회차를 열 때: 여기 SESSIONS 와 public/index.html 의 날짜 버튼,
// public/admin/index.html 의 SESSIONS 를 같이 고쳐 주세요.
export const SESSIONS = {
  "0105": "1/5(화) 14:00~19:00",
  "0112": "1/12(화) 14:00~19:00",
  "0119": "1/19(화) 14:00~19:00",
};
export const EXTRA_SESSIONS = { waitlist: "다음 일정 알림" };
export const CAPACITY = 8;
export const STATUSES = ["new", "contacted", "paid", "confirmed", "cancelled"];
