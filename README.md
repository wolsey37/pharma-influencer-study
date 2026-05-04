# 약사 인플루언서 AI 스터디 — 내 약사 어드민 만들기

> **4주 × 1시간**. 친한스토어 어드민 데이터로 본인만의 미니 약사 어드민을 한 메뉴씩 쌓아 완성하는 바이브코딩 실습.

[![Made with Claude Code](https://img.shields.io/badge/Made%20with-Claude%20Code-FF6B35?style=flat-square)](https://claude.ai/claude-code)
[![Browser MCP](https://img.shields.io/badge/Browser-MCP-3b82f6?style=flat-square)](https://browsermcp.io/)
[![Tailwind](https://img.shields.io/badge/UI-Tailwind%20CSS-38bdf8?style=flat-square)](https://tailwindcss.com)
[![Korean](https://img.shields.io/badge/Lang-한국어-EC4899?style=flat-square)]()

## ✨ 한 줄 소개

코드 한 줄도 안 씁니다. 한국어로 **"공구 일정 인사이트 만들어줘"** 한 줄이면 본인 데이터로 인사이트 페이지가 그려집니다. 4주 후엔 사이드바에 메뉴 4개가 든 본인만의 미니 어드민이 노트북에 통째로 생깁니다.

---

## 🎯 누구를 위한 강의?

- 친한스토어에서 **공구를 운영 중**인 약사 인플루언서
- 친한스토어 어드민에 매일 들어가지만, **본인 관점의 한눈에 보는 페이지**가 필요한 분
- 코딩은 부담스럽지만 *"내 데이터로 내 화면을 만들어보고 싶은"* 분

---

## 📅 4주 커리큘럼

| Week | 메뉴 | 자연어 한 줄 부탁 | 결과물 |
| --- | --- | --- | --- |
| **1** | 📋 공구 일정 인사이트 | `"공구 일정 인사이트 만들어줘"` | `plans.html` (인사이트 + 단계별 카드) |
| **2** | 📊 공구 매출 인사이트 | `"공구ID XXX 매출 인사이트 만들어줘"` | `dashboard.html` (리스트+상세, KPI/차트) |
| **3** | 🎁 이벤트 당첨자 폼 | `"공구ID XXX 이벤트 폼 만들어줘"` | `event.html` + `forms.json` + `form.html?gp=` |
| **4** | 💰 정산 요약 + 통합 Skill | `"정산 요약 만들어줘"` + `/내어드민갱신` | `settlements.html` + Skill 1개 |

매주 1시간:
1. 도입 (10분) — Browser MCP로 친한스토어 어드민 데이터 자동 추출
2. 페이지 생성 (40분) — Claude한테 한 줄 부탁
3. 마무리 (10분) — 사이드바 일관성 점검 + 다음 주 미리보기

---

## 🚀 빠른 시작

### 1. Clone + 정적 서버
```bash
git clone <이 저장소>
cd influencer-study
python3 -m http.server 4321 &   # 정적 서버 (백그라운드)
```

### 2. Claude Code + Browser MCP
```bash
# Claude Code 설치
curl -fsSL https://claude.ai/install.sh | bash   # macOS/Linux
# Windows PowerShell: iwr -useb https://claude.ai/install.ps1 | iex

# Browser MCP 등록 (한 번만)
claude mcp add browsermcp -- npx @browsermcp/mcp@latest

# Skill 폴더 복사 (한 번만)
mkdir -p ~/.claude/skills && cp skills/내어드민갱신.md ~/.claude/skills/
```

### 3. Chrome 확장 + Connect
[Browser MCP Chrome 확장](https://chromewebstore.google.com/) 설치 → 친한스토어 어드민 탭에서 **Connect** 클릭

### 4. 첫 주차 시작
```bash
claude
```
```
> 안녕! 오늘 친한스토어 데이터로 내 미니 어드민 첫 메뉴 만들 거야.
> 우선 my-admin/ 골격부터 만들어줘.
```

자세한 안내는 → [공구일정인사이트.md](./공구일정인사이트.md)

---

## 📂 디렉터리 구조

```
influencer-study/
├── README.md                       ← 지금 보는 파일
│
├── 공구일정인사이트.md             📋 Week 1 — 공구 일정 인사이트
├── 공구매출인사이트.md             📊 Week 2 — 공구 매출 인사이트
├── 이벤트폼.md                     🎁 Week 3 — 이벤트 당첨자 폼
├── 정산요약.md                     💰 Week 4 — 정산 요약 + 통합 Skill
│
├── event-template/                 Week 3 이벤트 폼 템플릿 (form.html, admin.html, Apps Script)
├── sample-data/                    어드민 다운로드 형식 합성 데이터 (어드민 권한 없을 때 폴백)
│   ├── plans.csv                   29건 공구 일정
│   ├── sales-900205.csv            단일 공구 매출
│   ├── sales-hourly-900205.csv     시간대별
│   └── settlements.csv             정산 10건
├── skills/
│   └── 내어드민갱신.md             통합 Skill (매주 명령 1번이면 모든 메뉴 갱신)
├── safety/
│   └── 약사법-광고규제-체크리스트.md
│
└── my-admin/                       👤 수강생 결과물 (Week 1에 Claude가 자동 생성)
    ├── curriculum.html             📚 4주 과정 개요
    ├── index.html                  🏠 라이브 KPI 홈
    ├── plans.html                  📋 공구 일정 인사이트
    ├── dashboard.html              📊 공구 매출 인사이트 (?gp=공구ID)
    ├── event.html                  🎁 이벤트 폼 허브
    ├── settlements.html            💰 정산 요약
    ├── event-pages/
    │   ├── forms.json              공구 메타 — 한 줄 추가로 새 폼 자동 생성
    │   ├── form.html               단일 폼 템플릿 (?gp=공구ID 동적 주입, localStorage 저장)
    │   └── admin.html              단일 어드민 템플릿 (공구ID별 시퀀스 #1, #2, ...)
    └── data/
        ├── plans.csv               (Browser MCP 또는 어드민 다운로드)
        ├── sales-{공구ID}.csv      (Browser MCP)
        ├── sales-hourly-{공구ID}.csv
        └── settlements.csv         (Browser MCP — 정산 페이지엔 다운로드 없음)
```

---

## 🎨 공통 UI 테마

모든 어드민 페이지가 동일한 디자인 패턴:

- **사이드바**:
  - 상단 그라디언트 로고 P + "My Pharma Admin" 라벨이 **클릭 가능 링크**(홈으로 이동, 별도 🏠 메뉴 없음)
  - 카테고리: `강의` (📚 커리큘럼) / `공구 관리` (📋 일정 · 📊 매출 · 🎁 이벤트) / `정산 관리` (💰 정산 요약)
  - footer 영역: 옅은 회색 + 상단 구분선 + 💡 `/내어드민갱신` 안내 칩
- **Hero 헤더**: 페이지별 색감 그라디언트 박스 + Week 뱃지
  - 커리큘럼 violet · 홈 blue↔pink · Week1 blue · Week2 emerald · Week3 pink · Week4 amber
- **자연어 안내 박스**: 각 페이지 본문에 "💡 Claude한테 '○○ 만들어줘' 한 줄로" 패턴
- 폰트: Pretendard / Apple system

> 인스타 공유용 폼 페이지(`event-pages/form.html`)는 별도 따뜻한 톤(주황) 디자인.

---

## 🤖 강의 철학 — 바이브코딩

> **코드 한 줄도 직접 안 씁니다.** 한국어로 *"이거 보고 메뉴 페이지 만들어줘"* 가 전부.

매 주차 흐름:
1. **데이터 자동 추출** (10분) — Browser MCP로 친한스토어 어드민 페이지에서 직접 가져오기 (다운로드 X)
2. **메뉴 페이지 만들기** (40분) — Claude한테 한 줄 부탁
3. **다음 주 미리보기** (10분)

매주 월요일 갱신:
```bash
# 친한스토어 어드민 탭에서 Browser MCP Connect
claude
> /내어드민갱신
```
한 줄로 일정·매출·정산 모두 갱신.

---

## ✅ 사전 준비물

### 필수
- 노트북 (macOS 또는 Windows)
- [Claude Code](https://claude.ai/claude-code) — Anthropic 계정 + 결제 수단
- Chrome 브라우저 + [Browser MCP 확장](https://chromewebstore.google.com/)
- 친한스토어 어드민 접근 가능 계정 (또는 `sample-data/` 폴백)

### 선택
- Cloudflare Pages 계정 — 이벤트 폼을 인스타 링크로 공유하려면
- 통합 Apps Script `/exec` URL — 이벤트 폼 응답을 외부 시트로 수집하려면 (강의 시간엔 브라우저 localStorage로 데모)

---

## 🏷 친한스토어 공구 단계 (참고)

Week 1 일정 카드 색깔 매핑에 사용되는 공구 단계 7종:

| 단계 | 의미 | 색깔 |
| --- | --- | --- |
| 신청대기 | 약사가 공구 신청 직후 | 회색 |
| 일정확정 | 운영팀이 일정 컨펌 | 노랑 |
| 옵션선택 | 옵션·가격 협의 | 주황 |
| 진행예정 | 준비 끝, 시작 대기 | 파랑 |
| 진행중 | 모집·판매 중 | 초록 |
| 진행종료 | 마감·정산 대기 | 검정 |
| 취소 | 진행 취소 (업체/약사) | 빨강 |

---

## 🛡 안전·법규

분석 결과·캡처를 SNS에 공유 시 약사법·의료광고 규정 준수.
→ [`safety/약사법-광고규제-체크리스트.md`](./safety/약사법-광고규제-체크리스트.md)

Week 4 마지막 5분 안전 운영 5계명:
1. 개인정보 마스킹 (정산 데이터의 약사 본명/계좌)
2. 광고 자가 점검 (대시보드 SNS 공유 전)
3. API 키 환경변수 (`~/.zshrc`)
4. 위험 작업은 plan 모드 (`claude --permission-mode plan`)
5. 월 사용량 모니터링 (`/cost`)

---

## 📚 강의 진행 가이드 (강사용)

- 각 주차 시작 10분은 수강생 본인이 친한스토어 어드민에 직접 접속하게 안내
- 어드민 권한 없는 수강생은 `sample-data/` 폴백
- 모든 실습은 수강생이 **직접 한국어로 명령** (강사가 받아쓰지 말 것)
- 마지막 5~10분 다음 주 메뉴 미리보기로 동기 부여

---

## 📖 주차별 상세 가이드

- [📋 Week 1 — 공구 일정 인사이트](./공구일정인사이트.md)
- [📊 Week 2 — 공구 매출 인사이트](./공구매출인사이트.md)
- [🎁 Week 3 — 이벤트 당첨자 폼](./이벤트폼.md)
- [💰 Week 4 — 정산 요약 + 통합 Skill](./정산요약.md)

---

## 🔗 관련 자료

- [Claude Code](https://claude.ai/claude-code) — Anthropic CLI 도구
- [Browser MCP](https://browsermcp.io/) — Claude가 Chrome 탭의 데이터를 직접 읽게 해주는 MCP 서버
- [친한스토어](https://store.friendly-pharmacist.com/) — 약사 인플루언서 공구 플랫폼
