# event-template — 이벤트 당첨자 폼 템플릿

친한스토어 공구 1건마다 별도 이벤트 폼 페이지를 생성하는 템플릿입니다. `event-prompt.md` 의 디자인 토큰·UI 스펙을 그대로 사용하되, 다음 두 가지가 추가되었습니다:

1. **공구ID hidden 필드** — 폼 제출 시 어느 공구의 응답인지 식별
2. **통합 Apps Script (Code.gs)** — 모든 공구 응답을 한 시트에 누적, `?gp=공구ID` 파라미터로 분리 조회

---

## 파일 구성

| 파일 | 역할 | 동적 주입 위치 |
|---|---|---|
| `index.html` | 당첨자 입력 폼 | 헤더 배지·상품 카드·hidden 필드`gp_id`·`GP_ID` 상수 |
| `admin.html` | 응답 조회/삭제/내보내기 | URL `?gp=공구ID` 자동 인식 |
| `Code.gs` | Apps Script 백엔드 | 시트 헤더 9컬럼, doGet `?gp=` 필터, handleSubmit `data.gpId` 저장 |

---

## 동적 주입 (plans.csv → 폼)

`index.html` 안의 다음 위치에 `[DYNAMIC: ...]` 주석으로 표시되어 있습니다. Claude한테 "이 공구로 이벤트 폼 만들어줘 — 공구ID {ID}" 라고 부탁하면 plans.csv에서 자동 추출해서 채웁니다.

| 위치 | 소스 컬럼 | 예시 |
|---|---|---|
| `<div class="header-badge">` 텍스트 | `약사닉네임_기수` | `유이약사 1기` |
| `<span class="tag">` 텍스트 | `브랜드` | `🛒 공동구매 · YDY뉴트리션` |
| `<h2>` 상품 카드 제목 | `상품` | `[공동구매] 친한약사 X YDY 데일리 이뮨 C&D` |
| `<input id="product" value="">` | `상품` | (자동) |
| 푸터 `admin.html?login` 링크 | (그대로) | (그대로) |
| JS 상수 `GP_ID` | `공구ID` | `'907692'` |
| hidden `<input id="gp_id">` | `공구ID` | (자동) |

### plans.csv 에 없어서 한 번 묻는 4개 메타
상품 카드 하단의 메타 4개는 plans.csv에 없으므로 폼 생성 시 사용자에게 한 번 묻습니다. 빈 값으로 두고 폼 생성 후 텍스트 직접 수정해도 됩니다.

- 판매가 / 할인율 (예: `판매가 52,500원 (35%↓)`)
- 옵션 / 박스 (예: `옵션 3 / 6박스`)
- 배송 정보 (예: `배송 무료 · CJ`)
- 소비기한 (예: `소비기한 2027-08-20`)

---

## 사전 준비 — Apps Script 1회 셋업 (강사용)

이 폼들이 공유하는 통합 Google Sheet + Apps Script를 한 번만 셋업합니다. 약사 인플루언서 수강생은 이 결과 URL만 받아쓰면 됩니다.

### 1. Google Sheet 생성
1. https://sheets.new 접속 → 빈 시트 생성
2. 시트 이름은 자동으로 `Untitled spreadsheet` — `친한약사 이벤트 당첨자` 등으로 변경

### 2. Apps Script 등록
1. 메뉴: 확장 프로그램 > Apps Script
2. 좌측 `Code.gs` 의 모든 내용 삭제
3. `event-template/Code.gs` 의 내용 전체 복사 → 붙여넣기 → 💾 저장
4. 함수 선택 드롭다운에서 `setup` 선택 → ▶ 실행 → 권한 승인
   - 시트에 `당첨자 명단` 탭이 생성되고 9컬럼 헤더가 입력됩니다
5. 우측 상단 **배포** > 새 배포
   - 유형: 웹 앱
   - 다음으로 실행: 나
   - 액세스 권한: 모든 사람 (익명 포함)
6. 배포 후 발급된 **`/exec` URL** 복사 (예: `https://script.google.com/macros/s/AKfycbz.../exec`)

### 3. 폼 페이지의 `APPS_SCRIPT_URL` 교체
- `index.html` 의 `const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/REPLACE_ME/exec';` 를 위 URL로 교체
- `admin.html` 도 동일하게 교체
- (Skill `/내어드민갱신`이 자동 처리하면 한 번만 환경변수에 넣어두면 됨)

---

## 사용 흐름 (Week 3 강의 + 매주 운영)

### 처음 — 공구 1건 폼 만들기
```
> 이 공구로 이벤트 폼 만들어줘 — 공구ID 907692
```
Claude가:
1. `data/plans.csv` 에서 공구ID 907692 행 찾기
2. `event-template/` 의 index.html · admin.html 복사 후 동적 주입
3. `event-pages/907692/index.html` + `event-pages/907692/admin.html` 생성
4. (선택) 메타 4개 묻고 채움

### 인스타 공유
- 폼 URL: `https://event-form-static.pages.dev/907692/index.html`
- (배포 안 하고 로컬 미리보기만 해도 OK — 강의 시간엔 로컬 더블클릭)

### 응답 조회
- 어드민 URL: `https://event-form-static.pages.dev/907692/admin.html?login`
- 또는 통합: `https://event-form-static.pages.dev/admin.html?gp=907692&login`

---

## (선택) Cloudflare Pages 배포

```bash
cd ~/my-pharma-admin
npx wrangler login
npx wrangler pages project create event-form-static --production-branch main
npx wrangler pages deploy . --project-name event-form-static --branch main
```

재배포:
```bash
cd ~/my-pharma-admin
npx wrangler pages deploy . --project-name event-form-static --branch main
```

배포 후 인스타 스토리에 `https://event-form-static.pages.dev/{공구ID}/` 링크 공유.

---

## 안전 가이드

- **개인정보:** 당첨자가 입력하는 수령인·연락처·주소는 배송 후 즉시 파기 (폼 푸터에 명시되어 있음)
- **약사법:** 폼 페이지 자체는 광고가 아니라 입력 폼이지만, 인스타에 공유할 때 첨부 메시지에는 약사법·의료광고 규정 적용 — `safety/약사법-광고규제-체크리스트.md` 참고
- **Apps Script 권한:** "모든 사람(익명)" 으로 배포되므로 시트에 민감 정보 추가 컬럼 두지 말 것
