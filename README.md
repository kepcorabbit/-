# 스칼프잇 아카데미 · 원데이 세미나 사이트

랜딩페이지 + 신청 접수 서버 + 관리자 페이지 한 벌. Netlify 무료 플랜에서 돌아가요.
(같은 저장소의 채용 랜딩 코드와는 브랜치가 완전히 따로예요: 이 사이트는 `academy` 브랜치)

| 주소 | 내용 |
|---|---|
| `/` , `/academy` | 랜딩페이지 (예전 광고 링크 `/academy?utm_...` 도 그대로 열림) |
| `/admin` , `/academy/admin` | 신청 관리 (기존 scalpitform 관리자 화면을 그대로 옮김, 비밀번호 로그인) |
| `POST /api/academy/lead` | 신청서 접수 |
| `GET /api/academy/leads` · `PATCH /api/academy/leads/:id` | 관리자 전용 (헤더 `x-admin-password`) |

신청 데이터는 Netlify Blobs(`academy-leads` 저장소)에 저장돼요. 따로 DB 가입이 필요 없어요.

## 처음 한 번: Netlify에 올리기
1. https://app.netlify.com/signup 에서 **GitHub로 가입**
2. **Add new project → Import an existing project → GitHub** → 저장소 `kepcorabbit/-` 선택
3. **Branch to deploy: `academy`** 로 바꾸고 **Deploy** (빌드 설정은 `netlify.toml`이 알아서 채움)
4. **Project configuration → Environment variables → Add a variable**
   - Key `ADMIN_PASSWORD`, Value = 관리자 비밀번호 → 저장 후 **Deploys → Trigger deploy**

## 회차 바꿀 때 (3곳)
- `netlify/lib/config.mjs` 의 `SESSIONS` (서버가 받는 날짜)
- `public/index.html` 의 날짜 문구와 `name="session"` 버튼
- `public/admin/index.html` 의 `SES`·`SLOT`·`SEAT_KEYS`·날짜 필터 옵션, `CAP`(정원)

## 추적
- Meta 픽셀 `1579180356818876` PageView / 신청 완료 시 `Lead`
- GTM `GTM-KLNF8RTQ` (`academy_view`, `academy_cta`, `academy_lead`)
- 신청 데이터에 utm_* · fbclid · 유입 주소가 같이 저장됨 → 관리자 CSV로 내려받기 가능
