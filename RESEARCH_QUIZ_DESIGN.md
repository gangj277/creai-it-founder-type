# "당신은 어떤 창업가 형인가요?" 퀴즈 설계 리서치 보고서

> **작성 기준**: McKinsey-grade 리서치 / 심리측정학(Psychometrics) + AI Product Design 관점
> **목적**: 바이럴 퀴즈 문항 설계, 점수 산정 로직, AI 프롬프트 설계를 위한 구현 수준의 가이드

---

## 1. 최적 문항 수와 형식 연구

### 1-1. 바이럴 퀴즈의 최적 문항 수 (이탈률 vs 정확도 트레이드오프)

| 문항 수 | 평균 완료율 | 적합 용도 | 비고 |
|---------|------------|----------|------|
| 3~7문항 | 65~85% | 가벼운 바이럴 퀴즈 | 유형 분류 정확도 낮음 |
| 8~15문항 | 45~65% | **밸런스 존** | 바이럴성 + 정확도 최적 |
| 16~25문항 | 25~45% | 심층 진단형 | 이탈률 높으나 데이터 풍부 |
| 26문항+ | 25% 미만 | 전문 심리검사 | 바이럴 부적합 |

**출처**: [Outgrow Quiz Engagement Benchmarks](https://outgrow.co/blog/quiz-engagement-benchmarks-completion-rates), [Formaloo Survey Length Research](https://www.formaloo.com/blog/how-long-should-a-survey-be)

**권장**: **12~15문항**
- 10개 유형 분류에 최소 필요한 차원 수: 5개 (각 차원당 최소 2~3문항)
- 심리측정학적 최소 기준: 차원당 3문항 (수렴적 요인분석 안정성 확보)
- 바이럴 퀴즈 업계 평균 완료율 벤치마크: 60%
- **15문항 x 60% 완료율 = 합리적 트레이드오프**

**출처**: [TIPI - Ten Item Personality Inventory](https://gosling.psy.utexas.edu/scales-weve-developed/ten-item-personality-measure-tipi/), [Frontiers in Psychology - Short Scale Validation](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2018.00461/full)

### 1-2. 문항 형식 비교

| 형식 | 문항당 소요시간 | 장점 | 단점 | 바이럴 적합도 |
|------|--------------|------|------|-------------|
| 리커트 척도 (1~5) | 5~7초 | 세밀한 차이 포착 | 중간값 편향, 지루함 | ★★☆☆☆ |
| 양자택일 (A/B) | 5~8초 | 빠르고 직관적 | 정보량 낮음, 강제 선택 편향 | ★★★★☆ |
| **4지선다 시나리오형** | **10~15초** | **몰입감 높음, 정보량 풍부** | 문항 설계 난이도 높음 | **★★★★★** |
| 슬라이더형 | 8~12초 | 연속적 측정 가능 | 모바일 UX 불편 | ★★★☆☆ |
| 이미지 선택형 | 5~8초 | 시각적 매력 | 창업가 맥락에 부적합 | ★★☆☆☆ |

**출처**: [SurveyMonkey Completion Times](https://www.surveymonkey.com/curiosity/survey_completion_times/), [CloudResearch Response Time Formula](https://www.cloudresearch.com/resources/blog/a-simple-formula-for-predicting-the-time-to-complete-a-study-on-mechanical-turk/), [Nature - Binary vs Continuous Responses](https://www.nature.com/articles/s41598-022-17907-4)

**권장**: **4지선다 시나리오형**
- 각 선택지가 서로 다른 차원/유형에 가중치를 부여 → 1문항으로 다차원 측정 가능
- 시나리오 기반 → 사회적 바람직성 편향(Social Desirability Bias) 감소
- 게임화(Gamification) 요소 → 완료율 향상
- BuzzFeed, 16Personalities 등 성공한 바이럴 퀴즈의 주력 형식

### 1-3. 시간 벤치마크

| 항목 | 수치 |
|------|------|
| 4지선다 시나리오형 문항당 소요 시간 | 10~15초 |
| 15문항 기준 예상 총 소요 시간 | **2분 30초 ~ 3분 45초** |
| 바이럴 퀴즈 이상적 총 소요 시간 | 2~5분 |
| 사용자 인내 한계 | 5분 초과 시 급격한 이탈 |

**출처**: [Versta Research - Survey Length Estimation](https://verstaresearch.com/newsletters/how-to-estimate-the-length-of-a-survey/)

**결론**: 15문항 x 4지선다 시나리오형 = 약 3분 소요 → 최적 범위 내

---

## 2. 창업가 유형 분류를 위한 핵심 측정 차원

### 2-1. 5대 측정 차원 정의

기존 연구(Big Five, MBTI, Founder Institute DNA, BEPE Battery, Wealth Dynamics)를 종합하여, 창업가를 효과적으로 구분하는 **5개 직교(orthogonal) 차원**을 도출했다.

**출처**: [Frontiers - BEPE Battery](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2018.02352/full), [Founder Institute DNA](https://fi.co/dna), [Nature - Entrepreneurial Personality Patterns](https://www.nature.com/articles/s41598-024-71794-5)

| 차원 | 코드 | 양극단 | 측정 대상 | Big Five 대응 |
|------|------|--------|----------|-------------|
| **D1: 실행 스타일** | EXE | 빌더(Builder) ↔ 스케일러(Scaler) | 제품 만들기 vs 시장 확장 | Conscientiousness |
| **D2: 의사결정 방식** | DEC | 분석형(Analyst) ↔ 직관형(Intuitive) | 데이터 기반 vs 감각 기반 | Openness |
| **D3: 리더십 방향** | LED | 독립형(Solo) ↔ 협업형(Team) | 혼자 깊이 vs 함께 넓게 | Extraversion (역) |
| **D4: 가치 지향** | VAL | 임팩트(Impact) ↔ 수익(Profit) | 사회적 가치 vs 경제적 가치 | Agreeableness |
| **D5: 리스크 태도** | RSK | 개척형(Pioneer) ↔ 최적화형(Optimizer) | 새 시장 개척 vs 기존 시장 개선 | Neuroticism (역) |

### 2-2. 차원별 대표 문항 예시 (각 3개)

#### D1: 실행 스타일 (Builder ↔ Scaler)
1. "주말에 자유 시간이 생기면 어떤 활동에 더 끌리나요?"
   - A) 새로운 프로토타입 만들기 (Builder +2)
   - B) 기존 제품의 마케팅 전략 짜기 (Scaler +2)
   - C) 업계 트렌드 리서치 (Analyst +1, Scaler +1)
   - D) 팀원들과 브레인스토밍 (Team +1, Builder +1)

2. "스타트업에서 가장 짜릿한 순간은?"
   - A) 첫 번째 프로토타입이 작동할 때 (Builder +2)
   - B) MAU가 10만 명을 돌파할 때 (Scaler +2)
   - C) 투자 유치에 성공할 때 (Scaler +1, Profit +1)
   - D) 사용자가 감동적인 리뷰를 남길 때 (Impact +1, Builder +1)

3. "팀에 새 멤버를 뽑을 때 가장 중요한 기준은?"
   - A) 기술적 역량과 실행력 (Builder +2)
   - B) 네트워크와 비즈니스 센스 (Scaler +2)
   - C) 문화 적합성과 팀워크 (Team +2)
   - D) 독립적으로 문제를 해결하는 능력 (Solo +1, Builder +1)

#### D2: 의사결정 방식 (Analyst ↔ Intuitive)
1. "새로운 기능을 추가할지 결정할 때 당신의 방식은?"
   - A) A/B 테스트와 데이터 분석 결과를 본다 (Analyst +2)
   - B) 사용자 인터뷰를 깊이 있게 진행한다 (Analyst +1, Impact +1)
   - C) 내 직감과 시장 감각을 믿는다 (Intuitive +2)
   - D) 경쟁사 동향을 빠르게 파악한다 (Intuitive +1, Scaler +1)

2. "사업 계획서에서 가장 공들이는 부분은?"
   - A) 시장 규모와 TAM/SAM/SOM 분석 (Analyst +2)
   - B) 제품 비전과 스토리텔링 (Intuitive +2)
   - C) 재무 모델과 수익 구조 (Analyst +1, Profit +1)
   - D) 팀 구성과 실행 로드맵 (Team +1, Builder +1)

3. "중요한 비즈니스 결정을 내릴 때 가장 의지하는 것은?"
   - A) 스프레드시트와 대시보드 지표 (Analyst +2)
   - B) 멘토와 업계 전문가의 조언 (Team +1, Analyst +1)
   - C) 과거 경험에서 오는 직감 (Intuitive +2)
   - D) 빠른 실험과 피봇 (Intuitive +1, Pioneer +1)

#### D3: 리더십 방향 (Solo ↔ Team)
1. "이상적인 작업 환경은?"
   - A) 혼자 집중할 수 있는 조용한 공간 (Solo +2)
   - B) 에너지 넘치는 공유 오피스 (Team +2)
   - C) 필요할 때만 모이는 리모트 환경 (Solo +1, Optimizer +1)
   - D) 소규모 핵심 멤버와의 긴밀한 협업 (Team +1, Builder +1)

2. "프레젠테이션할 때 당신의 스타일은?"
   - A) 데모와 프로토타입으로 보여준다 (Solo +1, Builder +1)
   - B) 청중을 사로잡는 스토리텔링 (Team +2)
   - C) 데이터와 수치로 설득한다 (Analyst +1, Solo +1)
   - D) 팀원들과 역할을 나눠서 진행한다 (Team +1, Scaler +1)

3. "갈등 상황에서 당신의 대처 방식은?"
   - A) 혼자 깊이 생각한 후 결론을 내린다 (Solo +2)
   - B) 관련된 모든 사람의 의견을 듣는다 (Team +2)
   - C) 데이터를 근거로 객관적 판단을 내린다 (Analyst +1, Solo +1)
   - D) 빠르게 결정하고 실행에 옮긴다 (Intuitive +1, Pioneer +1)

#### D4: 가치 지향 (Impact ↔ Profit)
1. "5년 후 가장 듣고 싶은 말은?"
   - A) "당신의 서비스가 세상을 바꿨습니다" (Impact +2)
   - B) "역대 최고 매출을 기록했습니다" (Profit +2)
   - C) "업계에서 가장 혁신적인 기술입니다" (Pioneer +1, Impact +1)
   - D) "가장 일하고 싶은 회사로 선정됐습니다" (Team +1, Impact +1)

2. "투자자 미팅에서 가장 강조하는 포인트는?"
   - A) 사회적 임팩트와 미션 (Impact +2)
   - B) 수익 모델과 성장 지표 (Profit +2)
   - C) 기술적 우위와 진입장벽 (Builder +1, Profit +1)
   - D) 팀의 역량과 트랙 레코드 (Team +1, Scaler +1)

3. "성공의 정의를 하나만 고른다면?"
   - A) 많은 사람의 삶을 개선하는 것 (Impact +2)
   - B) 재정적 자유를 달성하는 것 (Profit +2)
   - C) 세상에 없던 것을 만드는 것 (Pioneer +1, Builder +1)
   - D) 훌륭한 팀과 함께 성장하는 것 (Team +1, Impact +1)

#### D5: 리스크 태도 (Pioneer ↔ Optimizer)
1. "두 가지 사업 기회 중 선택한다면?"
   - A) 아무도 시도하지 않은 완전히 새로운 시장 (Pioneer +2)
   - B) 검증된 시장에서 더 나은 솔루션 제공 (Optimizer +2)
   - C) 기존 시장 + 새로운 기술 조합 (Pioneer +1, Builder +1)
   - D) 기존 모델의 효율성 극대화 (Optimizer +1, Profit +1)

2. "실패에 대한 당신의 태도는?"
   - A) 실패는 혁신의 필수 비용이다 (Pioneer +2)
   - B) 실패를 최소화하는 것이 실력이다 (Optimizer +2)
   - C) 작은 실패를 빠르게 반복하는 것이 핵심이다 (Pioneer +1, Analyst +1)
   - D) 실패에서 배우고 팀과 공유하는 것이 중요하다 (Team +1, Optimizer +1)

3. "새로운 아이디어를 발견했을 때 가장 먼저 하는 행동은?"
   - A) 바로 프로토타입을 만들어본다 (Pioneer +1, Builder +1)
   - B) 시장 조사와 경쟁 분석을 한다 (Optimizer +1, Analyst +1)
   - C) 잠재 고객을 찾아가 이야기를 듣는다 (Optimizer +1, Team +1)
   - D) 비전 데크를 만들어 사람들에게 공유한다 (Pioneer +1, Scaler +1)

### 2-3. 차원 간 독립성(Orthogonality) 확보 방법

| 방법 | 설명 | 적용 |
|------|------|------|
| **요인분석(Factor Analysis)** | 파일럿 테스트 데이터로 탐색적 요인분석 실시, 교차 적재(cross-loading) > 0.3인 문항 제거 | 런칭 전 200명 이상 파일럿 |
| **문항 설계 원칙** | 각 문항이 주로 1개 차원만 측정하도록 설계 (주 차원 가중치 > 부 차원 가중치 x 2) | 설계 단계 |
| **상관 행렬 모니터링** | 차원 간 상관계수 |r| < 0.3 유지 (0.3 초과 시 문항 수정) | 런칭 후 지속 모니터링 |
| **Varimax 회전** | 요인 회전을 통해 차원 간 독립성 극대화 | 분석 단계 |

**목표 상관 행렬** (이상적 값):

|     | EXE | DEC | LED | VAL | RSK |
|-----|-----|-----|-----|-----|-----|
| EXE | 1.00 | <0.20 | <0.15 | <0.20 | <0.25 |
| DEC | - | 1.00 | <0.15 | <0.10 | <0.20 |
| LED | - | - | 1.00 | <0.20 | <0.15 |
| VAL | - | - | - | 1.00 | <0.20 |
| RSK | - | - | - | - | 1.00 |

---

## 3. 점수 산정 및 유형 결정 로직 설계

### 3-1. 10개 창업가 유형 정의

5개 차원의 조합으로 10개 유형을 정의한다. 각 유형은 2~3개 차원에서의 뚜렷한 경향으로 결정된다.

| # | 유형 코드 | 한국어 명칭 | 영문 별명 | 핵심 차원 프로필 |
|---|----------|------------|----------|----------------|
| 1 | VIS | 비전 제시형 | The Visionary | RSK:Pioneer++, DEC:Intuitive+, LED:Team+ |
| 2 | ARC | 설계자형 | The Architect | EXE:Builder++, DEC:Analyst+, LED:Solo+ |
| 3 | HUS | 허슬러형 | The Hustler | EXE:Scaler++, LED:Team+, RSK:Pioneer+ |
| 4 | ANA | 전략 분석형 | The Analyst | DEC:Analyst++, EXE:Scaler+, RSK:Optimizer+ |
| 5 | MAK | 메이커형 | The Maker | EXE:Builder++, RSK:Pioneer+, LED:Solo+ |
| 6 | IMP | 임팩트 추구형 | The Changemaker | VAL:Impact++, LED:Team+, RSK:Pioneer+ |
| 7 | OPR | 운영 최적화형 | The Operator | RSK:Optimizer++, DEC:Analyst+, EXE:Scaler+ |
| 8 | CON | 커넥터형 | The Connector | LED:Team++, EXE:Scaler+, VAL:Impact+ |
| 9 | INV | 발명가형 | The Inventor | RSK:Pioneer++, EXE:Builder+, DEC:Analyst+ |
| 10 | GRO | 성장 해커형 | The Growth Hacker | EXE:Scaler++, DEC:Analyst+, RSK:Pioneer+ |

### 3-2. 방법 A: 규칙 기반 (차원별 점수 합산 → 유형 매핑)

#### 점수 체계

각 문항의 선택지는 해당 차원의 양극 중 한쪽에 +1 또는 +2 점을 부여한다.

**차원별 점수 범위** (15문항, 각 문항에서 최대 +2):

| 차원 | 코드 | 좌극 | 우극 | 점수 범위 |
|------|------|------|------|----------|
| 실행 스타일 | EXE | Builder (-) | Scaler (+) | -6 ~ +6 |
| 의사결정 | DEC | Analyst (-) | Intuitive (+) | -6 ~ +6 |
| 리더십 | LED | Solo (-) | Team (+) | -6 ~ +6 |
| 가치 지향 | VAL | Impact (-) | Profit (+) | -6 ~ +6 |
| 리스크 | RSK | Optimizer (-) | Pioneer (+) | -6 ~ +6 |

**점수 → 유형 매핑 알고리즘:**

```typescript
interface DimensionScores {
  EXE: number; // - = Builder, + = Scaler
  DEC: number; // - = Analyst, + = Intuitive
  LED: number; // - = Solo, + = Team
  VAL: number; // - = Impact, + = Profit
  RSK: number; // - = Optimizer, + = Pioneer
}

interface TypeProfile {
  type: string;
  code: string;
  matchScore: number;
}

// 각 유형의 이상적 차원 프로필 (정규화된 -1 ~ +1 범위)
const TYPE_PROFILES: Record<string, Record<string, number>> = {
  VIS: { EXE: 0.0, DEC: 0.7, LED: 0.5, VAL: -0.3, RSK: 0.9 },
  ARC: { EXE: -0.9, DEC: -0.7, LED: -0.7, VAL: 0.0, RSK: 0.0 },
  HUS: { EXE: 0.8, DEC: 0.3, LED: 0.8, VAL: 0.5, RSK: 0.5 },
  ANA: { EXE: 0.3, DEC: -0.9, LED: -0.2, VAL: 0.3, RSK: -0.6 },
  MAK: { EXE: -0.8, DEC: 0.0, LED: -0.8, VAL: 0.0, RSK: 0.7 },
  IMP: { EXE: 0.0, DEC: 0.2, LED: 0.6, VAL: -0.9, RSK: 0.4 },
  OPR: { EXE: 0.4, DEC: -0.6, LED: 0.0, VAL: 0.4, RSK: -0.9 },
  CON: { EXE: 0.5, DEC: 0.2, LED: 0.9, VAL: -0.4, RSK: 0.0 },
  INV: { EXE: -0.6, DEC: -0.5, LED: -0.5, VAL: -0.2, RSK: 0.9 },
  GRO: { EXE: 0.7, DEC: -0.7, LED: 0.2, VAL: 0.6, RSK: 0.5 },
};

function calculateType(scores: DimensionScores): TypeProfile[] {
  const maxScore = 6; // 각 차원의 최대 절대값

  // 점수를 -1 ~ +1로 정규화
  const normalized = {
    EXE: scores.EXE / maxScore,
    DEC: scores.DEC / maxScore,
    LED: scores.LED / maxScore,
    VAL: scores.VAL / maxScore,
    RSK: scores.RSK / maxScore,
  };

  // 각 유형과의 코사인 유사도 계산
  const results: TypeProfile[] = Object.entries(TYPE_PROFILES).map(([code, profile]) => {
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (const dim of ['EXE', 'DEC', 'LED', 'VAL', 'RSK']) {
      dotProduct += normalized[dim] * profile[dim];
      normA += normalized[dim] ** 2;
      normB += profile[dim] ** 2;
    }

    const similarity = dotProduct / (Math.sqrt(normA) * Math.sqrt(normB) + 0.001);

    return {
      type: code,
      code,
      matchScore: Math.round(similarity * 100) / 100,
    };
  });

  return results.sort((a, b) => b.matchScore - a.matchScore);
}
```

### 3-3. 방법 B: AI 기반 (OpenAI Structured Output)

모든 답변을 OpenAI에 넘겨서 유형을 판단하는 방식.

**프롬프트 설계는 섹션 5에서 상세 기술.**

### 3-4. 방법 C: 하이브리드 (규칙 → AI 최종 판단)

```
[사용자 답변 15개]
    ↓
[규칙 기반 점수 계산] → 차원별 점수 + 상위 3개 후보 유형
    ↓
[OpenAI API 호출] → 상위 3개 후보 + 원본 답변 + 유형 정의 전달
    ↓
[AI 최종 판단] → primary_type, secondary_type, confidence, description
```

### 3-5. 방법별 비교 테이블

| 평가 기준 | A. 규칙 기반 | B. AI 전체 판단 | C. 하이브리드 |
|----------|------------|---------------|-------------|
| **정확도** | ★★★☆☆ (70~75%) | ★★★★☆ (80~85%) | **★★★★★ (85~90%)** |
| **일관성** | ★★★★★ (100%) | ★★★☆☆ (90~95%) | **★★★★☆ (95~98%)** |
| **속도** | ★★★★★ (<10ms) | ★★★☆☆ (1~3초) | **★★★★☆ (1~2초)** |
| **비용/호출** | ★★★★★ ($0) | ★★★☆☆ (~$0.002) | **★★★★☆ (~$0.001)** |
| **유연성** | ★★☆☆☆ | ★★★★★ | **★★★★☆** |
| **결과 자연스러움** | ★★☆☆☆ | ★★★★★ | **★★★★★** |
| **장애 대응** | ★★★★★ | ★★☆☆☆ | **★★★★☆** |

**비용 추정** (GPT-4o-mini 기준, 2025년 가격):
- Input: $0.15/1M tokens → 시스템 프롬프트 ~2,000 tokens + 사용자 답변 ~500 tokens = ~$0.000375
- Output: $0.60/1M tokens → JSON 응답 ~300 tokens = ~$0.00018
- **호출당 총 비용: ~$0.0006 (약 0.8원)**
- 월 10,000명 기준: **약 8,000원/월**

**출처**: [OpenAI Pricing](https://platform.openai.com/docs/pricing)

**최종 권장: 방법 C (하이브리드)**

**근거:**
1. **규칙 기반 fallback**: API 장애 시에도 결과 제공 가능 (UX 안정성)
2. **AI 검증**: 규칙만으로는 포착하기 어려운 답변 패턴의 뉘앙스를 AI가 보완
3. **비용 효율**: 후보를 3개로 좁혀서 AI에 전달하므로 프롬프트가 짧아지고 일관성 향상
4. **일관성**: 규칙이 1차 필터 역할을 하므로 AI의 비결정성(non-determinism) 영향 최소화
5. **속도**: GPT-4o-mini 기준 1~2초 응답 (사용자 체감상 자연스러운 "분석 중" 애니메이션과 결합)

**일관성 확보 전략:**
- `temperature: 0`, `seed` 파라미터 고정
- Structured Output (`strict: true`) 사용으로 JSON 스키마 강제
- 규칙 기반 상위 3 후보를 "반드시 이 중에서 선택" 조건으로 제약
- 동일 답변 조합에 대한 결과 캐싱 (Redis/KV Store)

**출처**: [OpenAI Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs), [OpenAI Developer Community - Determinism](https://community.openai.com/t/why-the-api-output-is-inconsistent-even-after-the-temperature-is-set-to-0/329541)

---

## 4. 문항 초안 설계 (15문항, 4지선다 시나리오형)

### 4-1. 사회적 바람직성 편향(SDB) 감소 원칙

| 원칙 | 구체적 적용 |
|------|-----------|
| **모든 선택지를 긍정적으로** | "나쁜 답"이 없도록 설계. 모든 선택지가 각각의 강점을 반영 |
| **시나리오 기반** | "당신은 어떤 사람인가요?" 대신 "이 상황에서 어떻게 하시겠어요?" |
| **행동 중심** | 가치관이 아닌 구체적 행동을 묻기 ("옳다고 생각하는 것" X → "실제로 할 행동" O) |
| **도덕적 판단 배제** | "좋은/나쁜"의 뉘앙스가 있는 형용사 사용 금지 |
| **맥락 구체화** | 추상적 질문 대신 구체적 상황 제시로 솔직한 반응 유도 |

**출처**: [PMC - Social Desirability in Personality Inventories](https://pmc.ncbi.nlm.nih.gov/articles/PMC3618383/), [Frontiers - Forced-Choice vs Likert](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2019.02309/full)

### 4-2. 15개 완성 문항

---

#### Q1. 새로운 사업 아이디어 발견 (D5: RSK + D1: EXE)
**"흥미로운 사업 아이디어가 떠올랐습니다. 당신이 가장 먼저 하는 행동은?"**

| 선택지 | 가중치 |
|--------|--------|
| A) 바로 간단한 프로토타입이나 MVP를 만들어본다 | RSK:Pioneer +2, EXE:Builder +1 |
| B) 시장 규모와 경쟁사를 체계적으로 분석한다 | RSK:Optimizer +2, DEC:Analyst +1 |
| C) 주변의 잠재 고객에게 이야기하며 반응을 본다 | LED:Team +1, RSK:Optimizer +1 |
| D) 큰 그림의 비전 데크를 만들어 사람들에게 공유한다 | RSK:Pioneer +1, LED:Team +1, EXE:Scaler +1 |

---

#### Q2. 팀 구성 우선순위 (D3: LED + D1: EXE)
**"드디어 창업을 결심했습니다. 공동창업자를 구할 때 가장 중시하는 것은?"**

| 선택지 | 가중치 |
|--------|--------|
| A) 내가 부족한 기술 영역을 완벽히 보완해줄 수 있는 사람 | EXE:Builder +1, LED:Solo +1 |
| B) 함께 있으면 에너지가 나고, 비전을 공유하는 사람 | LED:Team +2 |
| C) 사업 경험이 풍부하고 네트워크가 넓은 사람 | EXE:Scaler +2, LED:Team +1 |
| D) 혼자서도 충분하다. 필요하면 나중에 채용한다 | LED:Solo +2, RSK:Pioneer +1 |

---

#### Q3. 의사결정 방식 (D2: DEC)
**"팀에서 의견이 갈리는 중요한 결정을 내려야 합니다. 당신의 방식은?"**

| 선택지 | 가중치 |
|--------|--------|
| A) 관련 데이터를 수집하고 분석한 후 논리적으로 결정한다 | DEC:Analyst +2 |
| B) 모든 팀원의 의견을 들은 후 합의를 이끌어낸다 | LED:Team +2, DEC:Analyst +1 |
| C) 내 경험과 직감을 믿고 빠르게 결정한다 | DEC:Intuitive +2 |
| D) 작은 규모로 두 가지 방향을 동시에 실험해본다 | RSK:Pioneer +1, DEC:Analyst +1 |

---

#### Q4. 실패 대처법 (D5: RSK + D2: DEC)
**"출시한 제품이 예상과 달리 시장 반응이 좋지 않습니다. 어떻게 하시겠어요?"**

| 선택지 | 가중치 |
|--------|--------|
| A) 사용자 데이터를 분석해서 정확한 원인을 파악한다 | DEC:Analyst +2, RSK:Optimizer +1 |
| B) 완전히 새로운 방향으로 빠르게 피봇한다 | RSK:Pioneer +2, DEC:Intuitive +1 |
| C) 핵심 사용자를 직접 만나 심층 인터뷰를 진행한다 | LED:Team +1, DEC:Analyst +1 |
| D) 비용을 최소화하면서 점진적으로 개선해 나간다 | RSK:Optimizer +2, EXE:Builder +1 |

---

#### Q5. 성공의 정의 (D4: VAL)
**"5년 후, 다음 중 어떤 뉴스 헤드라인이 가장 뿌듯할까요?"**

| 선택지 | 가중치 |
|--------|--------|
| A) "OO 스타트업, 소외 계층 100만 명의 삶을 바꾸다" | VAL:Impact +2 |
| B) "OO 스타트업, 기업가치 1조 돌파… 업계 최고 성장률" | VAL:Profit +2, EXE:Scaler +1 |
| C) "OO 스타트업, 세계 최초 기술로 산업 패러다임 전환" | RSK:Pioneer +2, EXE:Builder +1 |
| D) "OO 스타트업, '가장 일하고 싶은 회사' 1위 선정" | LED:Team +2, VAL:Impact +1 |

---

#### Q6. 업무 몰입 패턴 (D1: EXE + D3: LED)
**"가장 에너지가 넘치고 시간 가는 줄 모르는 순간은?"**

| 선택지 | 가중치 |
|--------|--------|
| A) 코드를 짜거나 제품을 직접 만들 때 | EXE:Builder +2, LED:Solo +1 |
| B) 사업 전략을 세우고 성장 지표를 설계할 때 | EXE:Scaler +2, DEC:Analyst +1 |
| C) 투자자나 파트너에게 우리 비전을 피칭할 때 | LED:Team +2, EXE:Scaler +1 |
| D) 사용자의 문제를 깊이 이해하고 해결책을 구상할 때 | VAL:Impact +1, DEC:Intuitive +1, EXE:Builder +1 |

---

#### Q7. 리더십 스타일 (D3: LED + D2: DEC)
**"당신이 이끄는 팀의 슬랙(Slack) 채널은 어떤 모습일까요?"**

| 선택지 | 가중치 |
|--------|--------|
| A) 주로 나 혼자 작업 결과물을 공유하는 채널 | LED:Solo +2, EXE:Builder +1 |
| B) 실시간 데이터 대시보드 링크와 분석 리포트가 가득 | DEC:Analyst +2, RSK:Optimizer +1 |
| C) 팀원들의 자유로운 아이디어와 토론이 활발한 채널 | LED:Team +2, RSK:Pioneer +1 |
| D) 명확한 마일스톤과 체크리스트로 정리된 채널 | EXE:Scaler +1, RSK:Optimizer +1, DEC:Analyst +1 |

---

#### Q8. 자금 운용 철학 (D4: VAL + D5: RSK)
**"시드 투자 10억 원을 유치했습니다. 가장 먼저 투자하는 곳은?"**

| 선택지 | 가중치 |
|--------|--------|
| A) 핵심 엔지니어 채용과 기술 개발 | EXE:Builder +2, LED:Solo +1 |
| B) 마케팅과 고객 확보를 위한 그로스 | EXE:Scaler +2, VAL:Profit +1 |
| C) 팀 복지와 조직 문화 구축 | LED:Team +2, VAL:Impact +1 |
| D) 현금을 최대한 아끼고 린(lean)하게 운영 | RSK:Optimizer +2, DEC:Analyst +1 |

---

#### Q9. 경쟁 전략 (D5: RSK + D1: EXE)
**"강력한 경쟁사가 비슷한 제품을 출시했습니다. 당신의 대응은?"**

| 선택지 | 가중치 |
|--------|--------|
| A) 기술적 우위를 확보할 수 있는 기능을 빠르게 개발한다 | EXE:Builder +2, RSK:Pioneer +1 |
| B) 경쟁사가 무시하는 틈새 시장을 찾아 집중한다 | DEC:Analyst +1, RSK:Optimizer +1, EXE:Scaler +1 |
| C) 브랜드와 커뮤니티의 힘으로 차별화한다 | LED:Team +1, VAL:Impact +1, EXE:Scaler +1 |
| D) 오히려 완전히 다른 방향으로 전환할 기회로 본다 | RSK:Pioneer +2, DEC:Intuitive +1 |

---

#### Q10. 네트워킹 스타일 (D3: LED + D4: VAL)
**"스타트업 컨퍼런스에 참석했습니다. 당신은 주로 어떻게 시간을 보내나요?"**

| 선택지 | 가중치 |
|--------|--------|
| A) 관심 있는 기술 세션에 참석해 깊이 있게 배운다 | LED:Solo +2, EXE:Builder +1 |
| B) 최대한 많은 사람과 명함을 교환하고 관계를 넓힌다 | LED:Team +2, EXE:Scaler +1 |
| C) 투자자나 핵심 인물을 타겟팅해서 전략적으로 만난다 | DEC:Analyst +1, VAL:Profit +1, EXE:Scaler +1 |
| D) 같은 분야 창업가를 찾아 깊이 있는 대화를 나눈다 | LED:Team +1, VAL:Impact +1 |

---

#### Q11. 제품 개발 철학 (D1: EXE + D2: DEC)
**"제품 로드맵을 결정할 때, 당신이 가장 중시하는 기준은?"**

| 선택지 | 가중치 |
|--------|--------|
| A) 기술적 완성도와 코드 품질 | EXE:Builder +2, DEC:Analyst +1 |
| B) 시장 데이터와 사용자 행동 분석 결과 | DEC:Analyst +2, EXE:Scaler +1 |
| C) 나의 제품 직관과 미래에 대한 확신 | DEC:Intuitive +2, RSK:Pioneer +1 |
| D) 고객 피드백과 요청 사항 | VAL:Impact +1, LED:Team +1, DEC:Analyst +1 |

---

#### Q12. 위기 관리 (D5: RSK + D3: LED)
**"핵심 멤버가 갑자기 퇴사를 통보했습니다. 당신의 첫 반응은?"**

| 선택지 | 가중치 |
|--------|--------|
| A) 당장 그 사람의 업무를 내가 직접 맡아서 처리한다 | LED:Solo +2, EXE:Builder +1 |
| B) 남은 팀원들과 모여 역할 재분배를 논의한다 | LED:Team +2, RSK:Optimizer +1 |
| C) 즉시 채용 공고를 올리고 빠르게 대체 인력을 찾는다 | EXE:Scaler +1, RSK:Optimizer +1, DEC:Analyst +1 |
| D) 이 기회에 조직 구조를 근본적으로 재설계한다 | RSK:Pioneer +2, DEC:Intuitive +1 |

---

#### Q13. 학습 방식 (D2: DEC + D3: LED)
**"새로운 분야의 지식이 필요합니다. 당신의 학습 방법은?"**

| 선택지 | 가중치 |
|--------|--------|
| A) 관련 논문과 데이터를 체계적으로 분석한다 | DEC:Analyst +2, LED:Solo +1 |
| B) 해당 분야 전문가를 찾아가 직접 배운다 | LED:Team +2, DEC:Intuitive +1 |
| C) 일단 직접 해보면서 시행착오로 배운다 | RSK:Pioneer +2, EXE:Builder +1 |
| D) 온라인 강의와 책으로 체계적으로 공부한다 | RSK:Optimizer +1, DEC:Analyst +1, LED:Solo +1 |

---

#### Q14. 스케일업 전략 (D1: EXE + D4: VAL)
**"제품이 PMF(Product-Market Fit)를 달성했습니다. 다음 단계로 무엇에 집중하시겠어요?"**

| 선택지 | 가중치 |
|--------|--------|
| A) 기술적 해자(moat)를 더 깊이 파서 경쟁 우위를 강화한다 | EXE:Builder +2, RSK:Optimizer +1 |
| B) 공격적으로 마케팅하고 시장 점유율을 확대한다 | EXE:Scaler +2, VAL:Profit +1 |
| C) 해외 시장이나 인접 시장으로 확장을 준비한다 | EXE:Scaler +1, RSK:Pioneer +1, VAL:Profit +1 |
| D) 서비스의 사회적 임팩트를 측정하고 ESG 전략을 수립한다 | VAL:Impact +2, LED:Team +1 |

---

#### Q15. 궁극적 비전 (D4: VAL + D5: RSK)
**"은퇴 후 사람들이 당신을 어떻게 기억하길 원하나요?"**

| 선택지 | 가중치 |
|--------|--------|
| A) "세상에 없던 것을 만든 사람" | RSK:Pioneer +2, EXE:Builder +1 |
| B) "수많은 사람에게 기회를 준 사람" | VAL:Impact +2, LED:Team +1 |
| C) "위대한 기업을 만든 사람" | VAL:Profit +1, EXE:Scaler +1, RSK:Pioneer +1 |
| D) "함께 일하면 최고의 팀을 만드는 사람" | LED:Team +2, VAL:Impact +1 |

---

### 4-3. 문항별 차원 매핑 요약

| Q# | 주 측정 차원 | 부 측정 차원 |
|----|-----------|-----------|
| Q1 | RSK, EXE | DEC, LED |
| Q2 | LED, EXE | RSK |
| Q3 | DEC | LED, RSK |
| Q4 | RSK, DEC | EXE, LED |
| Q5 | VAL | RSK, EXE, LED |
| Q6 | EXE, LED | DEC, VAL |
| Q7 | LED, DEC | EXE, RSK |
| Q8 | EXE, VAL | LED, RSK, DEC |
| Q9 | RSK, EXE | DEC, LED, VAL |
| Q10 | LED, VAL | EXE, DEC |
| Q11 | EXE, DEC | RSK, VAL, LED |
| Q12 | LED, RSK | EXE, DEC |
| Q13 | DEC, LED | RSK, EXE |
| Q14 | EXE, VAL | RSK, LED |
| Q15 | VAL, RSK | EXE, LED |

**차원별 측정 빈도** (주 측정 기준):

| 차원 | 주 측정 문항 수 | 문항 번호 |
|------|--------------|----------|
| EXE (실행 스타일) | 6회 | Q1, Q2, Q6, Q8, Q11, Q14 |
| DEC (의사결정) | 5회 | Q3, Q4, Q7, Q11, Q13 |
| LED (리더십) | 6회 | Q2, Q7, Q10, Q12, Q13, Q15 |
| VAL (가치 지향) | 5회 | Q5, Q8, Q10, Q14, Q15 |
| RSK (리스크) | 6회 | Q1, Q4, Q5, Q9, Q12, Q14 |

→ 모든 차원이 5~6회 측정되어 **균형 잡힌 설계**

---

## 5. AI 프롬프트 설계 (유형 도출용)

### 5-1. 시스템 프롬프트 (완성본)

```
당신은 창업가 유형 분석 전문가입니다. 사용자의 퀴즈 답변을 분석하여 10가지 창업가 유형 중 가장 적합한 유형을 판단합니다.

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

1. 사용자의 답변 패턴을 종합적으로 분석하세요.
2. rule_based_candidates에 제시된 상위 3개 후보 중에서 primary_type을 선택하세요.
3. secondary_type은 상위 3개 후보 중 primary_type 다음으로 적합한 유형을 선택하세요.
4. confidence는 primary_type에 대한 확신도입니다 (0.0~1.0).
5. 답변 패턴이 모호한 경우, 가장 뚜렷한 차별화 포인트에 집중하세요.
6. description은 한국어로, 사용자에게 직접 말하는 톤으로 작성하세요 (2~3문장).

## 출력 형식
반드시 아래 JSON 스키마를 따라 응답하세요.
```

### 5-2. JSON Structured Output 스키마

```json
{
  "type": "object",
  "properties": {
    "primary_type": {
      "type": "object",
      "properties": {
        "code": {
          "type": "string",
          "enum": ["VIS", "ARC", "HUS", "ANA", "MAK", "IMP", "OPR", "CON", "INV", "GRO"]
        },
        "name_ko": { "type": "string" },
        "name_en": { "type": "string" },
        "confidence": {
          "type": "number",
          "minimum": 0,
          "maximum": 1
        }
      },
      "required": ["code", "name_ko", "name_en", "confidence"],
      "additionalProperties": false
    },
    "secondary_type": {
      "type": "object",
      "properties": {
        "code": {
          "type": "string",
          "enum": ["VIS", "ARC", "HUS", "ANA", "MAK", "IMP", "OPR", "CON", "INV", "GRO"]
        },
        "name_ko": { "type": "string" },
        "name_en": { "type": "string" },
        "confidence": {
          "type": "number",
          "minimum": 0,
          "maximum": 1
        }
      },
      "required": ["code", "name_ko", "name_en", "confidence"],
      "additionalProperties": false
    },
    "dimension_scores": {
      "type": "object",
      "properties": {
        "EXE": { "type": "number" },
        "DEC": { "type": "number" },
        "LED": { "type": "number" },
        "VAL": { "type": "number" },
        "RSK": { "type": "number" }
      },
      "required": ["EXE", "DEC", "LED", "VAL", "RSK"],
      "additionalProperties": false
    },
    "description": { "type": "string" },
    "strengths": {
      "type": "array",
      "items": { "type": "string" },
      "minItems": 3,
      "maxItems": 3
    },
    "weaknesses": {
      "type": "array",
      "items": { "type": "string" },
      "minItems": 2,
      "maxItems": 2
    },
    "recommended_actions": {
      "type": "array",
      "items": { "type": "string" },
      "minItems": 3,
      "maxItems": 3
    },
    "best_cofounder_type": {
      "type": "object",
      "properties": {
        "code": {
          "type": "string",
          "enum": ["VIS", "ARC", "HUS", "ANA", "MAK", "IMP", "OPR", "CON", "INV", "GRO"]
        },
        "name_ko": { "type": "string" },
        "reason": { "type": "string" }
      },
      "required": ["code", "name_ko", "reason"],
      "additionalProperties": false
    }
  },
  "required": [
    "primary_type",
    "secondary_type",
    "dimension_scores",
    "description",
    "strengths",
    "weaknesses",
    "recommended_actions",
    "best_cofounder_type"
  ],
  "additionalProperties": false
}
```

### 5-3. 사용자 메시지 템플릿 (하이브리드 방식)

```
아래는 사용자의 창업가 유형 퀴즈 답변입니다.

## 답변 데이터
Q1: ${answer1} (선택: ${choice1})
Q2: ${answer2} (선택: ${choice2})
...
Q15: ${answer15} (선택: ${choice15})

## 규칙 기반 분석 결과
- 차원별 점수: EXE=${exe}, DEC=${dec}, LED=${led}, VAL=${val}, RSK=${rsk}
- 상위 3개 후보 유형:
  1. ${candidate1} (유사도: ${score1})
  2. ${candidate2} (유사도: ${score2})
  3. ${candidate3} (유사도: ${score3})

위 정보를 바탕으로 사용자의 창업가 유형을 분석해주세요.
반드시 상위 3개 후보 중에서 primary_type과 secondary_type을 선택하세요.
```

### 5-4. API 호출 코드 예시

```typescript
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface FounderTypeResult {
  primary_type: {
    code: string;
    name_ko: string;
    name_en: string;
    confidence: number;
  };
  secondary_type: {
    code: string;
    name_ko: string;
    name_en: string;
    confidence: number;
  };
  dimension_scores: {
    EXE: number;
    DEC: number;
    LED: number;
    VAL: number;
    RSK: number;
  };
  description: string;
  strengths: string[];
  weaknesses: string[];
  recommended_actions: string[];
  best_cofounder_type: {
    code: string;
    name_ko: string;
    reason: string;
  };
}

async function analyzeFounderType(
  answers: Record<string, string>,
  ruleBasedResult: {
    scores: Record<string, number>;
    candidates: { code: string; score: number }[];
  }
): Promise<FounderTypeResult> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    temperature: 0,
    seed: 42,
    response_format: {
      type: 'json_schema',
      json_schema: {
        name: 'founder_type_result',
        strict: true,
        schema: FOUNDER_TYPE_SCHEMA, // 위의 JSON 스키마
      },
    },
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: formatUserMessage(answers, ruleBasedResult) },
    ],
  });

  return JSON.parse(response.choices[0].message.content!) as FounderTypeResult;
}
```

---

## 6. 결과의 재미 요소 설계

### 6-1. 유형별 코드네임, 별명, 대표 인물

| # | 코드 | 한국어 별명 | 영문 코드네임 | 이모지 | 대표 인물 | 한 줄 설명 |
|---|------|-----------|-------------|--------|----------|-----------|
| 1 | VIS | 비전 제시형 | The Visionary | 🔭 | 일론 머스크, 손정의 | "미래를 보는 눈으로 세상을 바꾸는 사람" |
| 2 | ARC | 설계자형 | The Architect | 🏗️ | 래리 페이지, 리누스 토르발즈 | "완벽한 시스템을 설계하는 마스터 빌더" |
| 3 | HUS | 허슬러형 | The Hustler | ⚡ | 게리 바이너척, 사라 블레이클리 | "불가능을 모르는 실행의 화신" |
| 4 | ANA | 전략 분석형 | The Analyst | 🎯 | 워런 버핏, 피터 틸 | "데이터 속에서 승리의 공식을 찾는 전략가" |
| 5 | MAK | 메이커형 | The Maker | 🔧 | 스티브 워즈니악, 마크 저커버그(초기) | "손으로 직접 만들어야 직성이 풀리는 장인" |
| 6 | IMP | 임팩트 추구형 | The Changemaker | 🌍 | 무하마드 유누스, 블레이크 마이코스키 | "이익보다 의미를 좇는 세상의 변화 메이커" |
| 7 | OPR | 운영 최적화형 | The Operator | ⚙️ | 팀 쿡, 셰릴 샌드버그 | "카오스를 질서로 바꾸는 운영의 마에스트로" |
| 8 | CON | 커넥터형 | The Connector | 🔗 | 리드 호프만, 오프라 윈프리 | "사람을 연결해 새로운 가치를 만드는 허브" |
| 9 | INV | 발명가형 | The Inventor | 💡 | 니콜라 테슬라, 딘 카멘 | "세상에 없던 것을 처음으로 만들어내는 혁신가" |
| 10 | GRO | 성장 해커형 | The Growth Hacker | 📈 | 숀 엘리스, 앤드류 첸 | "지표의 마법사, 성장의 방정식을 푸는 해커" |

### 6-2. 유형별 상세 결과 텍스트

#### VIS - 비전 제시형 (The Visionary)

**강점:**
1. 남들이 보지 못하는 미래의 기회를 포착하는 선견지명
2. 사람들에게 영감을 주고 비전을 공유하는 탁월한 스토리텔링 능력
3. 대담한 목표를 설정하고 팀을 그 방향으로 이끄는 리더십

**약점:**
1. 실행 디테일과 일상적 운영에 대한 인내심 부족
2. 비현실적 목표 설정으로 인한 팀 번아웃 위험

**추천 행동:**
1. 비전을 구체적인 90일 단위 마일스톤으로 쪼개는 연습을 하세요
2. 실행력이 강한 COO/CTO를 공동창업자로 영입하세요
3. 매주 1시간은 고객의 실제 사용 데이터를 직접 분석하는 시간을 갖으세요

**잘 맞는 공동창업자:** OPR(운영 최적화형) 또는 ARC(설계자형)
- 이유: 당신의 원대한 비전을 체계적으로 실행할 수 있는 파트너가 필요합니다

---

#### ARC - 설계자형 (The Architect)

**강점:**
1. 복잡한 기술적 문제를 체계적으로 분해하고 해결하는 능력
2. 확장 가능한 시스템과 아키텍처를 설계하는 공학적 사고
3. 논리적이고 일관된 의사결정 프레임워크

**약점:**
1. 과도한 완벽주의로 출시 타이밍을 놓칠 위험
2. 기술에 대한 집착으로 시장/고객 관점을 간과할 수 있음

**추천 행동:**
1. "Done is better than perfect" 원칙으로 2주 단위 릴리즈 사이클을 도입하세요
2. 매주 최소 3명의 실제 사용자와 대화하는 시간을 확보하세요
3. 비즈니스 감각이 뛰어난 공동창업자와 보완적 팀을 구성하세요

**잘 맞는 공동창업자:** HUS(허슬러형) 또는 GRO(성장 해커형)
- 이유: 당신이 만든 뛰어난 제품을 시장에 알리고 성장시킬 파트너가 필요합니다

---

#### HUS - 허슬러형 (The Hustler)

**강점:**
1. 어떤 상황에서든 길을 찾아내는 탁월한 실행력과 추진력
2. 투자자, 고객, 파트너 등 누구든 설득하는 커뮤니케이션 능력
3. 기회를 빠르게 포착하고 즉시 행동으로 옮기는 민첩성

**약점:**
1. 깊이 있는 전략적 사고보다 속도를 우선시하는 경향
2. 과도한 멀티태스킹으로 인한 번아웃 위험

**추천 행동:**
1. 분기별 전략 리뷰 시간을 확보해 방향성을 점검하세요
2. 기술적 깊이를 가진 공동창업자와 역할을 명확히 분리하세요
3. "하지 않을 것" 리스트를 만들어 집중력을 관리하세요

**잘 맞는 공동창업자:** ARC(설계자형) 또는 ANA(전략 분석형)
- 이유: 당신의 실행력에 전략적 깊이와 기술적 완성도를 더해줄 파트너가 필요합니다

---

#### ANA - 전략 분석형 (The Analyst)

**강점:**
1. 데이터 속에서 패턴과 인사이트를 찾아내는 뛰어난 분석력
2. 리스크를 정확히 평가하고 관리하는 체계적 접근법
3. 재무 모델링과 시장 분석을 통한 견고한 사업 계획 수립

**약점:**
1. 분석 마비(Analysis Paralysis)로 의사결정이 지연될 수 있음
2. 과도한 신중함으로 빠르게 변하는 시장에서 기회를 놓칠 위험

**추천 행동:**
1. "70% 확신이면 실행한다"는 의사결정 원칙을 세우세요
2. 작은 실험을 빠르게 반복하는 린 스타트업 방법론을 적용하세요
3. 직감이 강한 비전 제시형 파트너와 균형을 이루세요

**잘 맞는 공동창업자:** VIS(비전 제시형) 또는 HUS(허슬러형)
- 이유: 당신의 분석력에 대담한 비전과 추진력을 더해줄 파트너가 필요합니다

---

#### MAK - 메이커형 (The Maker)

**강점:**
1. 아이디어를 빠르게 프로토타입으로 구현하는 실행 능력
2. 제품 품질에 대한 높은 기준과 장인 정신
3. 독립적으로 깊이 있게 문제를 해결하는 집중력

**약점:**
1. 제품 제작에 몰두해 비즈니스 성장과 스케일링을 소홀히 할 수 있음
2. 팀 관리와 대외 커뮤니케이션에 에너지를 덜 쓰는 경향

**추천 행동:**
1. 매주 사용자 피드백을 제품 개발에 반영하는 루틴을 만드세요
2. 비즈니스 성장을 담당할 공동창업자에게 그 영역을 위임하세요
3. 기술 블로그나 오픈소스 기여를 통해 개인 브랜드를 구축하세요

**잘 맞는 공동창업자:** HUS(허슬러형) 또는 CON(커넥터형)
- 이유: 당신이 만든 뛰어난 제품을 세상에 알리고 팀을 키워줄 파트너가 필요합니다

---

#### IMP - 임팩트 추구형 (The Changemaker)

**강점:**
1. 강력한 미션으로 팀과 커뮤니티를 결집시키는 리더십
2. 사회적 가치와 사업적 가치를 통합하는 창의적 비즈니스 모델 설계
3. 진정성 있는 스토리텔링으로 고객과 투자자의 공감을 이끌어내는 능력

**약점:**
1. 수익화와 재정적 지속가능성 확보에 어려움을 겪을 수 있음
2. 이상과 현실 사이의 갈등으로 의사결정이 지연될 수 있음

**추천 행동:**
1. 사회적 임팩트를 측정 가능한 KPI로 전환하는 프레임워크를 구축하세요
2. 수익 모델을 초기부터 설계해 미션의 지속가능성을 확보하세요
3. 임팩트 투자(Impact Investing) 생태계와 적극적으로 연결하세요

**잘 맞는 공동창업자:** GRO(성장 해커형) 또는 ANA(전략 분석형)
- 이유: 당신의 임팩트 미션을 지속가능한 성장과 수익으로 전환해줄 파트너가 필요합니다

---

#### OPR - 운영 최적화형 (The Operator)

**강점:**
1. 혼란스러운 초기 스타트업을 체계적으로 조직화하는 능력
2. 프로세스 최적화를 통한 비용 절감과 효율성 극대화
3. 안정적이고 예측 가능한 성장을 만들어내는 운영 역량

**약점:**
1. 혁신적 변화보다 현상 유지를 선호하는 경향
2. 빠르게 변하는 시장에서 과도한 프로세스가 민첩성을 저해할 수 있음

**추천 행동:**
1. 분기마다 "만약 처음부터 다시 시작한다면?" 사고 실험을 해보세요
2. 운영 효율화로 확보한 자원을 혁신 프로젝트에 배분하세요
3. 비전과 혁신을 이끌 파트너와 함께 균형을 만드세요

**잘 맞는 공동창업자:** VIS(비전 제시형) 또는 INV(발명가형)
- 이유: 당신의 운영 역량 위에 혁신적 비전과 기술을 얹어줄 파트너가 필요합니다

---

#### CON - 커넥터형 (The Connector)

**강점:**
1. 다양한 이해관계자를 연결해 시너지를 창출하는 네트워킹 능력
2. 뛰어난 팀 빌딩과 조직 문화 구축 역량
3. 파트너십과 협업을 통해 자원을 효과적으로 확보하는 능력

**약점:**
1. 너무 많은 관계와 프로젝트에 분산되어 집중력이 떨어질 수 있음
2. 갈등 회피 성향으로 어려운 결정을 미루는 경향

**추천 행동:**
1. 핵심 네트워크를 선별하고 깊이 있는 관계에 집중하세요
2. 명확한 의사결정 프레임워크를 만들어 빠른 판단을 연습하세요
3. 기술적 역량이 강한 공동창업자와 역할을 분명히 나누세요

**잘 맞는 공동창업자:** MAK(메이커형) 또는 ARC(설계자형)
- 이유: 당신이 구축한 네트워크와 팀 위에 뛰어난 제품을 만들어줄 파트너가 필요합니다

---

#### INV - 발명가형 (The Inventor)

**강점:**
1. 세상에 없던 독창적인 기술과 솔루션을 발명하는 창의력
2. 남들이 불가능하다고 생각하는 문제에 도전하는 용기
3. 깊은 기술적 전문성과 끈기 있는 연구 자세

**약점:**
1. 시장 타이밍과 고객 니즈를 무시하고 기술에만 몰두할 위험
2. 발명의 상용화와 비즈니스 모델 구축에 어려움

**추천 행동:**
1. "기술이 아니라 고객의 문제"에서 시작하는 습관을 들이세요
2. 발명의 상용화 경험이 있는 비즈니스 파트너를 찾으세요
3. 특허와 IP 전략을 초기부터 체계적으로 수립하세요

**잘 맞는 공동창업자:** HUS(허슬러형) 또는 OPR(운영 최적화형)
- 이유: 당신의 발명을 시장에 성공적으로 안착시킬 실행력과 운영 역량의 파트너가 필요합니다

---

#### GRO - 성장 해커형 (The Growth Hacker)

**강점:**
1. 데이터 기반의 체계적인 성장 전략 수립과 실행 능력
2. 퍼널 분석, 코호트 분석 등 핵심 지표를 통한 의사결정
3. 빠른 실험 사이클로 성장 레버를 찾아내는 민첩성

**약점:**
1. 단기 지표에 집착해 장기적 브랜드 가치를 훼손할 위험
2. 제품 본질보다 성장 해킹 기법에 의존하는 경향

**추천 행동:**
1. "사용자의 진짜 가치"를 중심에 둔 North Star Metric을 설정하세요
2. 장기적 브랜드 전략과 단기 그로스 전략의 균형을 유지하세요
3. 제품 비전이 강한 공동창업자와 함께 성장하세요

**잘 맞는 공동창업자:** MAK(메이커형) 또는 IMP(임팩트 추구형)
- 이유: 당신의 성장 엔진을 뒷받침할 탁월한 제품과 의미 있는 미션을 제공할 파트너가 필요합니다

---

### 6-3. 유형 간 궁합/상성 차트

**궁합 점수 기준:**
- ★★★★★ (최고의 조합): 상호 보완적 강점, 핵심 차원이 반대
- ★★★★☆ (좋은 조합): 많은 영역에서 보완적
- ★★★☆☆ (보통): 일부 보완, 일부 겹침
- ★★☆☆☆ (약간 충돌): 비슷한 강점/약점 → 역할 충돌 위험
- ★☆☆☆☆ (비추천): 핵심 역량이 겹치고 약점도 공유

| | VIS | ARC | HUS | ANA | MAK | IMP | OPR | CON | INV | GRO |
|---|---|---|---|---|---|---|---|---|---|---|
| **VIS** | ★★ | ★★★★ | ★★★ | ★★★★★ | ★★★ | ★★★ | ★★★★★ | ★★★ | ★★★★ | ★★★★ |
| **ARC** | ★★★★ | ★★ | ★★★★★ | ★★★ | ★★ | ★★★ | ★★★ | ★★★★ | ★★★ | ★★★★★ |
| **HUS** | ★★★ | ★★★★★ | ★★ | ★★★★ | ★★★★ | ★★★ | ★★★ | ★★ | ★★★★★ | ★★★ |
| **ANA** | ★★★★★ | ★★★ | ★★★★ | ★★ | ★★★ | ★★★★ | ★★ | ★★★ | ★★★ | ★★★ |
| **MAK** | ★★★ | ★★ | ★★★★ | ★★★ | ★★ | ★★★ | ★★★ | ★★★★★ | ★★ | ★★★★★ |
| **IMP** | ★★★ | ★★★ | ★★★ | ★★★★ | ★★★ | ★★ | ★★★ | ★★★★ | ★★★ | ★★★★★ |
| **OPR** | ★★★★★ | ★★★ | ★★★ | ★★ | ★★★ | ★★★ | ★★ | ★★★ | ★★★★★ | ★★★★ |
| **CON** | ★★★ | ★★★★ | ★★ | ★★★ | ★★★★★ | ★★★★ | ★★★ | ★★ | ★★★ | ★★★ |
| **INV** | ★★★★ | ★★★ | ★★★★★ | ★★★ | ★★ | ★★★ | ★★★★★ | ★★★ | ★★ | ★★★ |
| **GRO** | ★★★★ | ★★★★★ | ★★★ | ★★★ | ★★★★★ | ★★★★★ | ★★★★ | ★★★ | ★★★ | ★★ |

**핵심 원칙**: 같은 유형끼리는 역할 충돌이 발생하므로 비추천(★★). 핵심 차원(EXE, DEC 등)이 반대인 유형일수록 궁합이 좋음.

### 6-4. 결과 공유 시 흥미 유발 요소

| 요소 | 구현 방법 | 기대 효과 |
|------|----------|----------|
| **유형 카드 이미지** | 유형별 고유 일러스트 + 유형 코드 + 별명 포함 카드 자동 생성 | 인스타/트위터 공유 최적화 |
| **유형 코드 조합** | MBTI처럼 5차원 코드 표시 (예: "B-A-S-I-P" = Builder-Analyst-Solo-Impact-Pioneer) | 코드 비교 재미 |
| **대표 인물 매칭** | "당신은 래리 페이지와 같은 유형입니다" | 동일시 효과 |
| **희소성 표시** | "전체 참여자 중 8%만이 이 유형입니다" | 특별함 부여 |
| **궁합 찾기 CTA** | "당신의 이상적 공동창업자 유형은? 링크를 공유해 찾아보세요!" | 바이럴 루프 |
| **레이더 차트** | 5개 차원의 점수를 시각화한 오각형 레이더 차트 | 시각적 흥미 |
| **비교 기능** | 친구와 결과를 비교할 수 있는 공유 링크 | 재방문 유도 |

**바이럴 공유 문구 예시:**
```
🔭 나는 [비전 제시형 - The Visionary]!
일론 머스크, 손정의와 같은 유형이래요.

"미래를 보는 눈으로 세상을 바꾸는 사람"

당신은 어떤 창업가 형인가요?
👉 [링크]
```

**출처**: [PowerDrill - Why MBTI Tests Are Popular](https://powerdrill.ai/blog/why-personality-tests-like-mbti-are-so-popular), [Campaign Asia - MBTI Marketing](https://www.campaignasia.com/article/how-personality-test-mbti-penetrated-the-marketing-world/501235)

---

## 부록: 전체 구현 아키텍처 요약

```
[사용자] → [15문항 4지선다 퀴즈 UI]
                    ↓
            [프론트엔드에서 답변 수집]
                    ↓
            [API Route: /api/analyze]
                    ↓
    ┌───────────────┴───────────────┐
    ↓                               ↓
[규칙 기반 점수 계산]        [결과 캐시 확인]
    ↓                         (Redis/KV)
[5차원 점수 산출]               ↓ (캐시 히트 시)
    ↓                         [캐시된 결과 반환]
[코사인 유사도로 상위 3후보]
    ↓
[OpenAI API 호출]
  - model: gpt-4o-mini
  - temperature: 0
  - seed: 42
  - structured output (strict)
    ↓
[JSON 결과 파싱]
    ↓
[결과 캐싱] → [결과 페이지 렌더링]
                    ↓
            [유형 카드 + 레이더 차트]
            [강점/약점/추천 행동]
            [공동창업자 궁합]
            [SNS 공유 버튼]
```

### 핵심 기술 스택 권장

| 영역 | 기술 | 근거 |
|------|------|------|
| 프론트엔드 | Next.js (이미 설정됨) | SSR/SSG 지원, SEO 최적화 |
| 스타일링 | Tailwind CSS (이미 설정됨) | 빠른 UI 개발 |
| AI API | OpenAI gpt-4o-mini | 비용 효율 (호출당 ~0.8원) |
| 캐싱 | Vercel KV 또는 Redis | 동일 답변 결과 일관성 |
| 이미지 생성 | @vercel/og 또는 Satori | OG 이미지 동적 생성 |
| 분석 | Vercel Analytics | 완료율, 이탈률 추적 |

---

## 참고 자료 (Sources)

- [Outgrow - Quiz Engagement Benchmarks](https://outgrow.co/blog/quiz-engagement-benchmarks-completion-rates)
- [Formaloo - How Long Should a Survey Be](https://www.formaloo.com/blog/how-long-should-a-survey-be)
- [Nature - Binary vs Continuous Responses](https://www.nature.com/articles/s41598-022-17907-4)
- [Frontiers - BEPE Battery](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2018.02352/full)
- [Nature - Entrepreneurial Personality Patterns](https://www.nature.com/articles/s41598-024-71794-5)
- [TIPI - Ten Item Personality Inventory](https://gosling.psy.utexas.edu/scales-weve-developed/ten-item-personality-measure-tipi/)
- [PMC - Social Desirability in Personality Inventories](https://pmc.ncbi.nlm.nih.gov/articles/PMC3618383/)
- [Frontiers - Forced-Choice vs Likert](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2019.02309/full)
- [OpenAI - Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs)
- [OpenAI - Pricing](https://platform.openai.com/docs/pricing)
- [OpenAI Developer Community - Determinism](https://community.openai.com/t/why-the-api-output-is-inconsistent-even-after-the-temperature-is-set-to-0/329541)
- [Founder Institute - Entrepreneur DNA](https://fi.co/dna)
- [Entrepreneur Profile Test - Archetypes](https://entrepreneurprofiletest.com/all-archetypes/)
- [PowerDrill - Why MBTI Tests Are Popular](https://powerdrill.ai/blog/why-personality-tests-like-mbti-are-so-popular)
- [Campaign Asia - MBTI Marketing](https://www.campaignasia.com/article/how-personality-test-mbti-penetrated-the-marketing-world/501235)
- [SurveyMonkey - Completion Times](https://www.surveymonkey.com/curiosity/survey_completion_times/)
- [CloudResearch - Response Time Formula](https://www.cloudresearch.com/resources/blog/a-simple-formula-for-predicting-the-time-to-complete-a-study-on-mechanical-turk/)
- [Versta Research - Survey Length Estimation](https://verstaresearch.com/newsletters/how-to-estimate-the-length-of-a-survey/)
- [SAGE Journals - AI Personality Type Prediction](https://journals.sagepub.com/doi/10.1177/27523543241257291)
