import OpenAI from "openai";
import { z } from "zod";
import { zodTextFormat } from "openai/helpers/zod";
import {
  AIAnalysisResult,
  DimensionScores,
  TypeCandidate,
  UserAnswers,
} from "./types";
import { QUESTIONS } from "./questions";
import { getTypeProfile } from "./type-profiles";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const TYPE_CODES = [
  "VIS", "ARC", "HUS", "ANA", "MAK", "IMP", "OPR", "CON", "INV", "GRO",
] as const;

const TypeEnum = z.enum(TYPE_CODES);

const FounderTypeSchema = z.object({
  primary_type: z.object({
    code: TypeEnum,
    name_ko: z.string(),
    name_en: z.string(),
    confidence: z.number(),
  }),
  secondary_type: z.object({
    code: TypeEnum,
    name_ko: z.string(),
    name_en: z.string(),
    confidence: z.number(),
  }),
  dimension_scores: z.object({
    EXE: z.number(),
    DEC: z.number(),
    LED: z.number(),
    VAL: z.number(),
    RSK: z.number(),
  }),
  description: z.string(),
  strengths: z.array(z.string()),
  weaknesses: z.array(z.string()),
  recommended_actions: z.array(z.string()),
  best_cofounder_type: z.object({
    code: TypeEnum,
    name_ko: z.string(),
    reason: z.string(),
  }),
});

const SYSTEM_PROMPT = `당신은 창업가 유형 분석 전문가입니다. 사용자의 퀴즈 답변을 분석하여 10가지 창업가 유형 중 가장 적합한 유형을 판단합니다.

## 10가지 창업가 유형 정의

### 1. VIS - 비전 제시형 (The Visionary)
- 핵심 특성: 미래를 내다보는 통찰력과 큰 그림을 그리는 능력
- 강점: 영감을 주는 비전 제시, 트렌드 예측, 사람들을 동기부여
- 의사결정: 직관과 미래 비전에 기반한 대담한 결정
- 리스크: 높은 리스크 수용, 새로운 시장 개척 선호
- 약점: 실행 디테일 부족, 현실과 비전 사이의 괴리
- 대표 인물: 일론 머스크, 손정의

### 2. ARC - 설계자형 (The Architect)
- 핵심 특성: 체계적 설계 능력과 기술적 깊이
- 강점: 복잡한 시스템 설계, 기술 아키텍처 구축, 논리적 문제 해결
- 의사결정: 데이터와 논리에 기반한 분석적 접근
- 리스크: 중간 수준, 검증된 기술 기반 혁신 선호
- 약점: 과도한 완벽주의, 시장/고객 관점 부족
- 대표 인물: 리누스 토르발즈, 래리 페이지

### 3. HUS - 허슬러형 (The Hustler)
- 핵심 특성: 뛰어난 실행력과 세일즈 능력, 끊임없는 추진력
- 강점: 영업, 네트워킹, 빠른 실행, 자원 확보
- 의사결정: 직관적이고 빠른 판단, 행동 우선
- 리스크: 높은 리스크 수용, 기회 포착에 적극적
- 약점: 전략적 깊이 부족, 번아웃 위험
- 대표 인물: 게리 바이너척, 사라 블레이클리

### 4. ANA - 전략 분석형 (The Analyst)
- 핵심 특성: 철저한 분석력과 전략적 사고
- 강점: 시장 분석, 재무 모델링, 데이터 기반 의사결정, 리스크 관리
- 의사결정: 데이터와 분석에 기반한 체계적 접근
- 리스크: 보수적, 검증된 기회에 집중
- 약점: 분석 마비(analysis paralysis), 과도한 신중함
- 대표 인물: 워런 버핏, 피터 틸

### 5. MAK - 메이커형 (The Maker)
- 핵심 특성: 직접 만드는 것을 사랑하는 장인 정신
- 강점: 프로토타이핑, 제품 개발, 기술 구현, 독립적 실행
- 의사결정: 만들어보면서 판단, 실험 중심
- 리스크: 높은 편, 새로운 시도에 적극적
- 약점: 스케일링 관심 부족, 비즈니스 측면 경시
- 대표 인물: 스티브 워즈니악, 마크 저커버그(초기)

### 6. IMP - 임팩트 추구형 (The Changemaker)
- 핵심 특성: 사회적 가치와 의미 있는 변화에 대한 열정
- 강점: 미션 중심 리더십, 커뮤니티 구축, 스토리텔링
- 의사결정: 사회적 임팩트를 최우선 기준으로 판단
- 리스크: 중간, 의미 있는 리스크는 수용
- 약점: 수익화 어려움, 이상과 현실의 갈등
- 대표 인물: 무하마드 유누스, 블레이크 마이코스키

### 7. OPR - 운영 최적화형 (The Operator)
- 핵심 특성: 효율성 극대화와 시스템 최적화 능력
- 강점: 프로세스 설계, 비용 최적화, 품질 관리, 안정적 성장
- 의사결정: 데이터 기반 점진적 개선
- 리스크: 매우 보수적, 리스크 최소화 추구
- 약점: 혁신 속도 부족, 현상 유지 경향
- 대표 인물: 팀 쿡, 셰릴 샌드버그

### 8. CON - 커넥터형 (The Connector)
- 핵심 특성: 사람과 사람, 자원과 기회를 연결하는 능력
- 강점: 네트워킹, 파트너십 구축, 팀 빌딩, 커뮤니케이션
- 의사결정: 관계와 합의를 중시, 협력적 접근
- 리스크: 중간, 협력을 통한 리스크 분산
- 약점: 혼자 결정하기 어려움, 방향성 흔들림
- 대표 인물: 리드 호프만, 오프라 윈프리

### 9. INV - 발명가형 (The Inventor)
- 핵심 특성: 독창적 아이디어와 기술 혁신에 대한 집착
- 강점: 독창적 발명, 기술 혁신, 특허/IP 창출, 문제의 근본적 해결
- 의사결정: 기술적 가능성과 독창성 기준
- 리스크: 매우 높음, 아무도 가지 않는 길 선호
- 약점: 시장성 무시, 타이밍 실패
- 대표 인물: 니콜라 테슬라, 딘 카멘

### 10. GRO - 성장 해커형 (The Growth Hacker)
- 핵심 특성: 데이터 기반 성장 전략과 스케일링 능력
- 강점: 그로스 해킹, 퍼널 최적화, 지표 관리, 빠른 실험
- 의사결정: 데이터와 실험 결과에 기반
- 리스크: 중간, 계산된 리스크 수용
- 약점: 제품 본질보다 지표에 집착, 장기 비전 부족
- 대표 인물: 숀 엘리스, 앤드류 첸

## 분석 규칙

1. 사용자의 답변 패턴을 종합적으로 분석하세요. 각 답변이 어떤 성향을 드러내는지 구체적으로 파악하세요.
2. rule_based_candidates에 제시된 상위 3개 후보 중에서 primary_type을 선택하세요.
3. secondary_type은 상위 3개 후보 중 primary_type 다음으로 적합한 유형을 선택하세요.
4. confidence는 primary_type에 대한 확신도입니다 (0.0~1.0).
5. 답변 패턴이 모호한 경우, 가장 뚜렷한 차별화 포인트에 집중하세요.

## 출력 가이드라인 (매우 중요!)

모든 텍스트는 한국어로 작성하며, 사용자에게 직접 말하는 2인칭 톤("당신은...")을 사용하세요.

### description (5~7문장, 풍부하고 구체적으로)
- 첫 문장: 사용자의 핵심 창업가 정체성을 한 문장으로 요약
- 중간: 사용자의 답변 패턴에서 드러난 구체적인 성향 2~3가지를 설명 (예: "새로운 아이디어를 발견하면 즉시 프로토타입을 만들어보는 당신의 성향은...")
- 마지막: 이 유형이 창업 환경에서 어떤 고유한 가치를 만들어내는지 설명

### strengths (5개, 각 항목 2문장 이상)
- 각 강점을 구체적으로 설명하세요. 단순히 "리더십이 뛰어납니다"가 아니라 "팀이 방향을 잃었을 때 명확한 비전을 제시하며, 구성원 각자의 역할을 재정립하여 팀의 에너지를 되살리는 능력이 탁월합니다" 수준으로 상세하게 작성
- 가능하면 실제 창업 상황 예시를 포함

### weaknesses (4개, 각 항목 2문장 이상, 건설적 톤)
- "성장 포인트"로서 건설적으로 표현하되, 구체적인 상황과 그 영향을 설명
- 예: "빠른 실행을 중시하다 보면 시장 검증 없이 개발에 몰두할 수 있습니다. 이로 인해 고객이 실제로 원하지 않는 제품을 완성하게 되는 리스크가 있습니다."

### recommended_actions (5개, 실행 가능한 구체적 행동)
- 각 행동은 "무엇을", "어떻게", "왜" 해야 하는지 포함 (2~3문장)
- 추상적 조언("네트워킹을 하세요")이 아닌 구체적 행동("매주 1명의 다른 유형 창업가와 30분 커피챗을 진행하세요. 특히 당신이 부족한 운영/분석 역량을 가진 OPR/ANA 유형과의 대화에서 새로운 관점을 얻을 수 있습니다.")

### best_cofounder_type.reason (3~4문장)
- 왜 이 유형이 최고의 공동창업자인지, 어떻게 시너지를 내는지, 구체적인 협업 시나리오를 포함

## 출력 형식
반드시 아래 JSON 스키마를 따라 응답하세요.`;

function formatUserMessage(
  answers: UserAnswers,
  scores: DimensionScores,
  candidates: TypeCandidate[]
): string {
  const answerLines = QUESTIONS.map((q) => {
    const answer = answers[String(q.id)];
    const option = q.options.find((o) => o.label === answer);
    return `Q${q.id}: ${answer} - "${option?.text ?? "unknown"}"`;
  }).join("\n");

  const candidateLines = candidates
    .map(
      (c, i) =>
        `  ${i + 1}. ${c.code} - ${getTypeProfile(c.code).nameKo} (유사도: ${c.similarity})`
    )
    .join("\n");

  return `아래는 사용자의 창업가 유형 퀴즈 답변입니다.

## 답변 데이터
${answerLines}

## 규칙 기반 분석 결과
- 차원별 점수: EXE=${scores.EXE.toFixed(2)}, DEC=${scores.DEC.toFixed(2)}, LED=${scores.LED.toFixed(2)}, VAL=${scores.VAL.toFixed(2)}, RSK=${scores.RSK.toFixed(2)}
- 상위 3개 후보 유형:
${candidateLines}

위 정보를 바탕으로 사용자의 창업가 유형을 심층 분석해주세요.

중요 지침:
- 반드시 상위 3개 후보 중에서 primary_type과 secondary_type을 선택하세요.
- 사용자의 실제 답변 패턴을 구체적으로 언급하며 분석하세요.
- 모든 텍스트 필드는 풍부하고 상세하게 작성하세요. 짧고 뻔한 답변은 절대 금지입니다.
- description은 5~7문장, strengths는 5개(각 2문장+), weaknesses는 4개(각 2문장+), recommended_actions는 5개(각 2~3문장)로 작성하세요.`;
}

export async function analyzeWithAI(
  answers: UserAnswers,
  normalizedScores: DimensionScores,
  candidates: TypeCandidate[]
): Promise<AIAnalysisResult> {
  const response = await openai.responses.parse({
    model: "gpt-5-mini",
    reasoning: { effort: "low" },
    input: [
      { role: "system", content: SYSTEM_PROMPT },
      {
        role: "user",
        content: formatUserMessage(answers, normalizedScores, candidates),
      },
    ],
    text: {
      format: zodTextFormat(FounderTypeSchema, "founder_type_result"),
    },
  });

  const parsed = response.output_parsed;
  if (!parsed) {
    throw new Error("Failed to parse AI response");
  }

  return parsed as AIAnalysisResult;
}
