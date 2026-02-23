# "당신은 어떤 창업가 형인가요?" — 기획서

> 창업가 성향 진단 퀴즈. 15문항 응답 → AI 유형 분석 → DB 저장 → 결과 링크 공유.

---

## 1. 서비스 플로우

```
[랜딩 /]  →  [퀴즈 /quiz]  →  [API 분석]  →  [결과 /result/[id]]
                                    ↓
                              DB에 결과 저장
                            (고유 ID 발급)
```

- **랜딩** (`/`) — "당신은 어떤 창업가 형인가요?" + 테스트 시작 버튼
- **퀴즈** (`/quiz`) — 15문항 순차 진행, 단일 페이지 SPA
- **분석** (`POST /api/analyze`) — 하이브리드(규칙+AI) 유형 분석 → DB 저장 → 고유 ID 반환
- **결과** (`/result/[id]`) — DB에서 결과 조회, OG 이미지 포함 → 링크 공유 가능

핵심: 결과가 DB에 고유 ID로 저장되므로, `/result/abc123` 같은 링크를 누구에게든 공유할 수 있다.

---

## 2. 유형 체계 — 5차원 × 10유형

### 5대 측정 차원

| 차원 | 코드 | 양극단 A | 양극단 B |
|------|------|---------|---------|
| 실행 스타일 | EXE | Builder (만드는 사람) | Scaler (키우는 사람) |
| 의사결정 방식 | DEC | Analyst (데이터 기반) | Intuitive (직관 기반) |
| 리더십 방향 | LED | Solo (독립 추진) | Team (팀 오케스트레이션) |
| 가치 지향 | VAL | Impact (사회적 가치) | Profit (경제적 가치) |
| 리스크 태도 | RSK | Optimizer (안정 추구) | Pioneer (개척 추구) |

### 10가지 창업가 유형

| # | 코드 | 한국어 명칭 | 영문 별명 | 핵심 차원 | 대표 인물 |
|---|------|-----------|----------|----------|----------|
| 1 | VIS | 비전 제시형 | The Visionary | RSK:Pioneer++, DEC:Intuitive+ | 일론 머스크, 손정의 |
| 2 | ARC | 설계자형 | The Architect | EXE:Builder++, DEC:Analyst+ | 래리 페이지, 리누스 토르발즈 |
| 3 | HUS | 허슬러형 | The Hustler | EXE:Scaler++, LED:Team+ | 게리 바이너척, 사라 블레이클리 |
| 4 | ANA | 전략 분석형 | The Analyst | DEC:Analyst++, RSK:Optimizer+ | 워런 버핏, 피터 틸 |
| 5 | MAK | 메이커형 | The Maker | EXE:Builder++, LED:Solo+ | 스티브 워즈니악, 마크 저커버그(초기) |
| 6 | IMP | 임팩트 추구형 | The Changemaker | VAL:Impact++, LED:Team+ | 무하마드 유누스, 블레이크 마이코스키 |
| 7 | OPR | 운영 최적화형 | The Operator | RSK:Optimizer++, DEC:Analyst+ | 팀 쿡, 셰릴 샌드버그 |
| 8 | CON | 커넥터형 | The Connector | LED:Team++, EXE:Scaler+ | 리드 호프만, 오프라 윈프리 |
| 9 | INV | 발명가형 | The Inventor | RSK:Pioneer++, EXE:Builder+ | 니콜라 테슬라, 딘 카멘 |
| 10 | GRO | 성장 해커형 | The Growth Hacker | EXE:Scaler++, DEC:Analyst+ | 숀 엘리스, 앤드류 첸 |

### 유형 간 궁합 (공동창업자 매칭)

| 유형 | 최고의 공동창업자 | 이유 |
|------|---------------|------|
| VIS | OPR 또는 ARC | 비전을 체계적으로 실행할 파트너 |
| ARC | HUS 또는 GRO | 제품을 시장에 알릴 파트너 |
| HUS | ARC 또는 ANA | 실행력에 전략과 기술을 더할 파트너 |
| ANA | VIS 또는 HUS | 분석력에 추진력을 더할 파트너 |
| MAK | CON 또는 HUS | 제품을 세상에 연결할 파트너 |
| IMP | GRO 또는 ANA | 임팩트를 지속가능하게 성장시킬 파트너 |
| OPR | VIS 또는 INV | 안정적 운영에 혁신을 줄 파트너 |
| CON | MAK 또는 ARC | 연결한 기회를 실체로 구현할 파트너 |
| INV | HUS 또는 CON | 발명을 시장에 연결할 파트너 |
| GRO | MAK 또는 IMP | 성장 엔진 위에 강한 제품/미션을 올릴 파트너 |

---

## 3. 문항 설계 — 15문항 × 4지선다 시나리오형

### 설계 원칙

- **15문항**, 차원당 5~6회 측정, 소요시간 약 3분
- **4지선다 시나리오형** — 각 선택지가 서로 다른 차원에 가중치 부여
- 모든 선택지를 긍정적으로, 행동 중심, 도덕 판단 배제 (사회적 바람직성 편향 방지)

### 15문항 목록

| Q# | 시나리오 | 주 측정 차원 |
|----|---------|------------|
| Q1 | 새로운 사업 아이디어 발견 | RSK, EXE |
| Q2 | 공동창업자 선택 기준 | LED, EXE |
| Q3 | 팀 내 의사결정 방식 | DEC |
| Q4 | 제품 실패 후 대처 | RSK, DEC |
| Q5 | 5년 후 뉴스 헤드라인 | VAL |
| Q6 | 가장 몰입하는 업무 | EXE, LED |
| Q7 | 팀 슬랙 채널 모습 | LED, DEC |
| Q8 | 시드 투자금 운용 | EXE, VAL |
| Q9 | 경쟁사 대응 전략 | RSK, EXE |
| Q10 | 컨퍼런스 네트워킹 | LED, VAL |
| Q11 | 제품 로드맵 결정 기준 | EXE, DEC |
| Q12 | 핵심 멤버 퇴사 대처 | LED, RSK |
| Q13 | 새 분야 학습 방법 | DEC, LED |
| Q14 | PMF 달성 후 전략 | EXE, VAL |
| Q15 | 은퇴 후 기억되고 싶은 모습 | VAL, RSK |

> 상세 문항 텍스트, 선택지, 가중치 매핑은 `RESEARCH_QUIZ_DESIGN.md` 4장 참조.

---

## 4. AI 분석 로직 — 하이브리드 방식

### 흐름

```
[사용자 답변 15개]
       ↓
[1단계: 규칙 기반] → 5차원 점수 계산 → 코사인 유사도 → 상위 3개 후보 유형
       ↓
[2단계: GPT-4o-mini] → 상위 3후보 + 원본 답변 → Structured Output → 최종 판단
       ↓
[DB 저장] → 고유 ID 발급 → /result/[id]로 리다이렉트
```

### 왜 하이브리드인가

| 기준 | 규칙만 | AI만 | 하이브리드 (채택) |
|------|-------|------|----------------|
| 정확도 | 70~75% | 80~85% | **85~90%** |
| 일관성 | 100% | 90~95% | **95~98%** |
| 속도 | <10ms | 1~3초 | **1~2초** |
| 비용/호출 | $0 | ~$0.002 | **~$0.0006 (약 0.8원)** |
| 장애 대응 | 무장애 | API 의존 | **규칙 기반 fallback** |

### 일관성 확보

- `temperature: 0`, `seed: 42` 고정
- Structured Output strict 모드
- 규칙 기반 상위 3후보 중에서만 선택하도록 제약
- 동일 답변 조합에 대한 결과 캐싱

### AI 응답 JSON 스키마

```json
{
  "primary_type": { "code": "VIS", "name_ko": "비전 제시형", "name_en": "The Visionary", "confidence": 0.85 },
  "secondary_type": { "code": "INV", "name_ko": "발명가형", "name_en": "The Inventor", "confidence": 0.62 },
  "dimension_scores": { "EXE": 0.3, "DEC": 0.7, "LED": 0.5, "VAL": -0.3, "RSK": 0.9 },
  "description": "당신은 ...",
  "strengths": ["...", "...", "..."],
  "weaknesses": ["...", "..."],
  "recommended_actions": ["...", "...", "..."],
  "best_cofounder_type": { "code": "OPR", "name_ko": "운영 최적화형", "reason": "..." }
}
```

---

## 5. 기술 아키텍처

### 프로젝트 구조

```
app/
  page.tsx                          # 랜딩 페이지
  quiz/
    page.tsx                        # 퀴즈 진행 (클라이언트 컴포넌트)
  result/
    [id]/
      page.tsx                      # 결과 페이지 (DB에서 조회)
      opengraph-image.tsx           # 동적 OG 이미지
  api/
    analyze/
      route.ts                      # AI 분석 + DB 저장 + ID 반환
  lib/
    questions.ts                    # 15개 문항 데이터
    types.ts                        # 타입 정의
    type-profiles.ts                # 10개 유형 이상적 차원 점수
    scoring.ts                      # 규칙 기반 점수 계산 + 코사인 유사도
    openai.ts                       # OpenAI 클라이언트 + 프롬프트
  db/
    schema.ts                       # Drizzle 스키마
    index.ts                        # DB 클라이언트
  components/
    quiz/
      QuizContainer.tsx
      QuestionCard.tsx
      ProgressBar.tsx
    result/
      ResultCard.tsx
      RadarChart.tsx
public/
  images/
    types/                          # 10개 유형별 캐릭터 이미지
```

### 기술 스택

| 영역 | 선택 | 이유 |
|------|------|------|
| 프레임워크 | Next.js 16 + React 19 | 이미 설치됨 |
| 스타일링 | Tailwind CSS v4 | 이미 설치됨 |
| 상태 관리 | useReducer + sessionStorage | 외부 라이브러리 불필요 |
| AI 분석 | GPT-4o-mini + Structured Output | 호출당 0.8원 |
| DB | Neon PostgreSQL + Drizzle ORM | 무료 티어, 결과 저장 + ID 발급 |
| OG 이미지 | opengraph-image.tsx (Satori) | 링크 공유 시 미리보기 |
| 캐릭터 이미지 | AI 사전 생성 후 정적 서빙 | 1회성 비용, 운영비 $0 |

### DB 스키마

```sql
CREATE TABLE quiz_results (
  id TEXT PRIMARY KEY,                      -- nanoid 등으로 생성 (URL-safe 고유 ID)
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- 유형 결과
  primary_type VARCHAR(3) NOT NULL,         -- 'VIS', 'ARC' 등
  secondary_type VARCHAR(3) NOT NULL,
  confidence REAL NOT NULL,

  -- 5차원 점수
  score_exe REAL NOT NULL,
  score_dec REAL NOT NULL,
  score_led REAL NOT NULL,
  score_val REAL NOT NULL,
  score_rsk REAL NOT NULL,

  -- AI 생성 텍스트
  description TEXT NOT NULL,
  strengths TEXT[] NOT NULL,                -- 3개
  weaknesses TEXT[] NOT NULL,               -- 2개
  recommended_actions TEXT[] NOT NULL,       -- 3개
  best_cofounder_type VARCHAR(3) NOT NULL,
  best_cofounder_reason TEXT NOT NULL,

  -- 원본 답변 (분석용)
  answers JSONB NOT NULL                    -- { "1": "A", "2": "C", ... }
);

CREATE INDEX idx_results_type ON quiz_results(primary_type);
CREATE INDEX idx_results_created ON quiz_results(created_at);
```

### 결과 페이지 (`/result/[id]`)

```
┌─────────────────────────────────┐
│     캐릭터 이미지                  │
│                                 │
│      비전 제시형                   │
│      The Visionary              │
│      "미래를 보는 눈으로           │
│       세상을 바꾸는 사람"          │
├─────────────────────────────────┤
│  강점 3가지                      │
│  성장 포인트 2가지                │
│  추천 행동 3가지                  │
│  대표 창업가: 일론 머스크, 손정의   │
├─────────────────────────────────┤
│  최고의 공동창업자 유형            │
│  → 운영 최적화형 (The Operator)   │
├─────────────────────────────────┤
│  5차원 레이더 차트                │
│  (EXE / DEC / LED / VAL / RSK)  │
└─────────────────────────────────┘
```

OG 이미지가 자동 생성되므로, 이 URL을 카톡/인스타/어디든 붙여넣기만 하면 미리보기가 표시된다.

### 동적 OG 이미지 (`opengraph-image.tsx`)

- Edge Runtime 실행
- 1200x630px (OpenGraph 표준)
- 유형별 대표 컬러 + 캐릭터 + 유형명 표시
- 한국어 폰트 서브셋 필요

### 예상 운영 비용

| 항목 | 월 비용 |
|------|--------|
| Vercel 호스팅 | 무료 ~ $20 |
| OpenAI API (30,000회) | ~$9 (~12,000원) |
| Neon DB | 무료 (Free tier 0.5GB) |
| **합계** | **~0원 ~ 32,000원/월** |

---

## 6. 구현 순서

1. 프로젝트 셋업 — DB 연결 (Neon + Drizzle), OpenAI 연결, 라우팅 구조
2. 데이터 레이어 — 문항 데이터 (`questions.ts`), 유형 프로필 (`type-profiles.ts`), DB 스키마
3. 퀴즈 UI — QuizContainer, QuestionCard, ProgressBar
4. 분석 API — 규칙 기반 점수 계산 + GPT-4o-mini 하이브리드 → DB 저장 → ID 반환
5. 결과 페이지 — DB에서 조회, ResultCard, RadarChart
6. OG 이미지 — opengraph-image.tsx (링크 공유 시 미리보기)
7. 랜딩 페이지 — / 페이지 디자인
8. 캐릭터 이미지 — 10개 유형별 AI 생성 후 정적 배치

---

*작성일: 2026-02-22*
*상세 문항/가중치/프롬프트: `RESEARCH_QUIZ_DESIGN.md` 참조*
