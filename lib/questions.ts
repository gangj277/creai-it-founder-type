import { QuizQuestion } from "./types";

/**
 * 15문항 × 4지선다 시나리오형 퀴즈
 *
 * 가중치 규칙:
 * - positive pole: Scaler(EXE+), Intuitive(DEC+), Team(LED+), Profit(VAL+), Pioneer(RSK+)
 * - negative pole: Builder(EXE-), Analyst(DEC-), Solo(LED-), Impact(VAL-), Optimizer(RSK-)
 */
export const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    scenario: "새로운 사업 아이디어 발견",
    question:
      "흥미로운 사업 아이디어가 떠올랐습니다. 당신이 가장 먼저 하는 행동은?",
    options: [
      {
        label: "A",
        text: "바로 간단한 프로토타입이나 MVP를 만들어본다",
        weights: [
          { dimension: "RSK", pole: "positive", value: 2 },
          { dimension: "EXE", pole: "negative", value: 1 },
        ],
      },
      {
        label: "B",
        text: "시장 규모와 경쟁사를 체계적으로 분석한다",
        weights: [
          { dimension: "RSK", pole: "negative", value: 2 },
          { dimension: "DEC", pole: "negative", value: 1 },
        ],
      },
      {
        label: "C",
        text: "주변의 잠재 고객에게 이야기하며 반응을 본다",
        weights: [
          { dimension: "LED", pole: "positive", value: 1 },
          { dimension: "RSK", pole: "negative", value: 1 },
        ],
      },
      {
        label: "D",
        text: "큰 그림의 비전 데크를 만들어 사람들에게 공유한다",
        weights: [
          { dimension: "RSK", pole: "positive", value: 1 },
          { dimension: "LED", pole: "positive", value: 1 },
          { dimension: "EXE", pole: "positive", value: 1 },
        ],
      },
    ],
  },
  {
    id: 2,
    scenario: "팀 구성 우선순위",
    question:
      "드디어 창업을 결심했습니다. 공동창업자를 구할 때 가장 중시하는 것은?",
    options: [
      {
        label: "A",
        text: "내가 부족한 기술 영역을 완벽히 보완해줄 수 있는 사람",
        weights: [
          { dimension: "EXE", pole: "negative", value: 1 },
          { dimension: "LED", pole: "negative", value: 1 },
        ],
      },
      {
        label: "B",
        text: "함께 있으면 에너지가 나고, 비전을 공유하는 사람",
        weights: [{ dimension: "LED", pole: "positive", value: 2 }],
      },
      {
        label: "C",
        text: "사업 경험이 풍부하고 네트워크가 넓은 사람",
        weights: [
          { dimension: "EXE", pole: "positive", value: 2 },
          { dimension: "LED", pole: "positive", value: 1 },
        ],
      },
      {
        label: "D",
        text: "혼자서도 충분하다. 필요하면 나중에 채용한다",
        weights: [
          { dimension: "LED", pole: "negative", value: 2 },
          { dimension: "RSK", pole: "positive", value: 1 },
        ],
      },
    ],
  },
  {
    id: 3,
    scenario: "의사결정 방식",
    question:
      "팀에서 의견이 갈리는 중요한 결정을 내려야 합니다. 당신의 방식은?",
    options: [
      {
        label: "A",
        text: "관련 데이터를 수집하고 분석한 후 논리적으로 결정한다",
        weights: [{ dimension: "DEC", pole: "negative", value: 2 }],
      },
      {
        label: "B",
        text: "모든 팀원의 의견을 들은 후 합의를 이끌어낸다",
        weights: [
          { dimension: "LED", pole: "positive", value: 2 },
          { dimension: "DEC", pole: "negative", value: 1 },
        ],
      },
      {
        label: "C",
        text: "내 경험과 직감을 믿고 빠르게 결정한다",
        weights: [{ dimension: "DEC", pole: "positive", value: 2 }],
      },
      {
        label: "D",
        text: "작은 규모로 두 가지 방향을 동시에 실험해본다",
        weights: [
          { dimension: "RSK", pole: "positive", value: 1 },
          { dimension: "DEC", pole: "negative", value: 1 },
        ],
      },
    ],
  },
  {
    id: 4,
    scenario: "실패 대처법",
    question:
      "출시한 제품이 예상과 달리 시장 반응이 좋지 않습니다. 어떻게 하시겠어요?",
    options: [
      {
        label: "A",
        text: "사용자 데이터를 분석해서 정확한 원인을 파악한다",
        weights: [
          { dimension: "DEC", pole: "negative", value: 2 },
          { dimension: "RSK", pole: "negative", value: 1 },
        ],
      },
      {
        label: "B",
        text: "완전히 새로운 방향으로 빠르게 피봇한다",
        weights: [
          { dimension: "RSK", pole: "positive", value: 2 },
          { dimension: "DEC", pole: "positive", value: 1 },
        ],
      },
      {
        label: "C",
        text: "핵심 사용자를 직접 만나 심층 인터뷰를 진행한다",
        weights: [
          { dimension: "LED", pole: "positive", value: 1 },
          { dimension: "DEC", pole: "negative", value: 1 },
        ],
      },
      {
        label: "D",
        text: "비용을 최소화하면서 점진적으로 개선해 나간다",
        weights: [
          { dimension: "RSK", pole: "negative", value: 2 },
          { dimension: "EXE", pole: "negative", value: 1 },
        ],
      },
    ],
  },
  {
    id: 5,
    scenario: "성공의 정의",
    question:
      '5년 후, 다음 중 어떤 뉴스 헤드라인이 가장 뿌듯할까요?',
    options: [
      {
        label: "A",
        text: '"OO 스타트업, 소외 계층 100만 명의 삶을 바꾸다"',
        weights: [{ dimension: "VAL", pole: "negative", value: 2 }],
      },
      {
        label: "B",
        text: '"OO 스타트업, 기업가치 1조 돌파… 업계 최고 성장률"',
        weights: [
          { dimension: "VAL", pole: "positive", value: 2 },
          { dimension: "EXE", pole: "positive", value: 1 },
        ],
      },
      {
        label: "C",
        text: '"OO 스타트업, 세계 최초 기술로 산업 패러다임 전환"',
        weights: [
          { dimension: "RSK", pole: "positive", value: 2 },
          { dimension: "EXE", pole: "negative", value: 1 },
        ],
      },
      {
        label: "D",
        text: '"OO 스타트업, \'가장 일하고 싶은 회사\' 1위 선정"',
        weights: [
          { dimension: "LED", pole: "positive", value: 2 },
          { dimension: "VAL", pole: "negative", value: 1 },
        ],
      },
    ],
  },
  {
    id: 6,
    scenario: "업무 몰입 패턴",
    question: "가장 에너지가 넘치고 시간 가는 줄 모르는 순간은?",
    options: [
      {
        label: "A",
        text: "코드를 짜거나 제품을 직접 만들 때",
        weights: [
          { dimension: "EXE", pole: "negative", value: 2 },
          { dimension: "LED", pole: "negative", value: 1 },
        ],
      },
      {
        label: "B",
        text: "사업 전략을 세우고 성장 지표를 설계할 때",
        weights: [
          { dimension: "EXE", pole: "positive", value: 2 },
          { dimension: "DEC", pole: "negative", value: 1 },
        ],
      },
      {
        label: "C",
        text: "투자자나 파트너에게 우리 비전을 피칭할 때",
        weights: [
          { dimension: "LED", pole: "positive", value: 2 },
          { dimension: "EXE", pole: "positive", value: 1 },
        ],
      },
      {
        label: "D",
        text: "사용자의 문제를 깊이 이해하고 해결책을 구상할 때",
        weights: [
          { dimension: "VAL", pole: "negative", value: 1 },
          { dimension: "DEC", pole: "positive", value: 1 },
          { dimension: "EXE", pole: "negative", value: 1 },
        ],
      },
    ],
  },
  {
    id: 7,
    scenario: "리더십 스타일",
    question:
      "당신이 이끄는 팀의 슬랙(Slack) 채널은 어떤 모습일까요?",
    options: [
      {
        label: "A",
        text: "주로 나 혼자 작업 결과물을 공유하는 채널",
        weights: [
          { dimension: "LED", pole: "negative", value: 2 },
          { dimension: "EXE", pole: "negative", value: 1 },
        ],
      },
      {
        label: "B",
        text: "실시간 데이터 대시보드 링크와 분석 리포트가 가득",
        weights: [
          { dimension: "DEC", pole: "negative", value: 2 },
          { dimension: "RSK", pole: "negative", value: 1 },
        ],
      },
      {
        label: "C",
        text: "팀원들의 자유로운 아이디어와 토론이 활발한 채널",
        weights: [
          { dimension: "LED", pole: "positive", value: 2 },
          { dimension: "RSK", pole: "positive", value: 1 },
        ],
      },
      {
        label: "D",
        text: "명확한 마일스톤과 체크리스트로 정리된 채널",
        weights: [
          { dimension: "EXE", pole: "positive", value: 1 },
          { dimension: "RSK", pole: "negative", value: 1 },
          { dimension: "DEC", pole: "negative", value: 1 },
        ],
      },
    ],
  },
  {
    id: 8,
    scenario: "자금 운용 철학",
    question:
      "시드 투자 10억 원을 유치했습니다. 가장 먼저 투자하는 곳은?",
    options: [
      {
        label: "A",
        text: "핵심 엔지니어 채용과 기술 개발",
        weights: [
          { dimension: "EXE", pole: "negative", value: 2 },
          { dimension: "LED", pole: "negative", value: 1 },
        ],
      },
      {
        label: "B",
        text: "마케팅과 고객 확보를 위한 그로스",
        weights: [
          { dimension: "EXE", pole: "positive", value: 2 },
          { dimension: "VAL", pole: "positive", value: 1 },
        ],
      },
      {
        label: "C",
        text: "팀 복지와 조직 문화 구축",
        weights: [
          { dimension: "LED", pole: "positive", value: 2 },
          { dimension: "VAL", pole: "negative", value: 1 },
        ],
      },
      {
        label: "D",
        text: "현금을 최대한 아끼고 린(lean)하게 운영",
        weights: [
          { dimension: "RSK", pole: "negative", value: 2 },
          { dimension: "DEC", pole: "negative", value: 1 },
        ],
      },
    ],
  },
  {
    id: 9,
    scenario: "경쟁 전략",
    question:
      "강력한 경쟁사가 비슷한 제품을 출시했습니다. 당신의 대응은?",
    options: [
      {
        label: "A",
        text: "기술적 우위를 확보할 수 있는 기능을 빠르게 개발한다",
        weights: [
          { dimension: "EXE", pole: "negative", value: 2 },
          { dimension: "RSK", pole: "positive", value: 1 },
        ],
      },
      {
        label: "B",
        text: "경쟁사가 무시하는 틈새 시장을 찾아 집중한다",
        weights: [
          { dimension: "DEC", pole: "negative", value: 1 },
          { dimension: "RSK", pole: "negative", value: 1 },
          { dimension: "EXE", pole: "positive", value: 1 },
        ],
      },
      {
        label: "C",
        text: "브랜드와 커뮤니티의 힘으로 차별화한다",
        weights: [
          { dimension: "LED", pole: "positive", value: 1 },
          { dimension: "VAL", pole: "negative", value: 1 },
          { dimension: "EXE", pole: "positive", value: 1 },
        ],
      },
      {
        label: "D",
        text: "오히려 완전히 다른 방향으로 전환할 기회로 본다",
        weights: [
          { dimension: "RSK", pole: "positive", value: 2 },
          { dimension: "DEC", pole: "positive", value: 1 },
        ],
      },
    ],
  },
  {
    id: 10,
    scenario: "네트워킹 스타일",
    question:
      "스타트업 컨퍼런스에 참석했습니다. 당신은 주로 어떻게 시간을 보내나요?",
    options: [
      {
        label: "A",
        text: "관심 있는 기술 세션에 참석해 깊이 있게 배운다",
        weights: [
          { dimension: "LED", pole: "negative", value: 2 },
          { dimension: "EXE", pole: "negative", value: 1 },
        ],
      },
      {
        label: "B",
        text: "최대한 많은 사람과 명함을 교환하고 관계를 넓힌다",
        weights: [
          { dimension: "LED", pole: "positive", value: 2 },
          { dimension: "EXE", pole: "positive", value: 1 },
        ],
      },
      {
        label: "C",
        text: "투자자나 핵심 인물을 타겟팅해서 전략적으로 만난다",
        weights: [
          { dimension: "DEC", pole: "negative", value: 1 },
          { dimension: "VAL", pole: "positive", value: 1 },
          { dimension: "EXE", pole: "positive", value: 1 },
        ],
      },
      {
        label: "D",
        text: "같은 분야 창업가를 찾아 깊이 있는 대화를 나눈다",
        weights: [
          { dimension: "LED", pole: "positive", value: 1 },
          { dimension: "VAL", pole: "negative", value: 1 },
        ],
      },
    ],
  },
  {
    id: 11,
    scenario: "제품 개발 철학",
    question:
      "제품 로드맵을 결정할 때, 당신이 가장 중시하는 기준은?",
    options: [
      {
        label: "A",
        text: "기술적 완성도와 코드 품질",
        weights: [
          { dimension: "EXE", pole: "negative", value: 2 },
          { dimension: "DEC", pole: "negative", value: 1 },
        ],
      },
      {
        label: "B",
        text: "시장 데이터와 사용자 행동 분석 결과",
        weights: [
          { dimension: "DEC", pole: "negative", value: 2 },
          { dimension: "EXE", pole: "positive", value: 1 },
        ],
      },
      {
        label: "C",
        text: "나의 제품 직관과 미래에 대한 확신",
        weights: [
          { dimension: "DEC", pole: "positive", value: 2 },
          { dimension: "RSK", pole: "positive", value: 1 },
        ],
      },
      {
        label: "D",
        text: "고객 피드백과 요청 사항",
        weights: [
          { dimension: "VAL", pole: "negative", value: 1 },
          { dimension: "LED", pole: "positive", value: 1 },
          { dimension: "DEC", pole: "negative", value: 1 },
        ],
      },
    ],
  },
  {
    id: 12,
    scenario: "위기 관리",
    question:
      "핵심 멤버가 갑자기 퇴사를 통보했습니다. 당신의 첫 반응은?",
    options: [
      {
        label: "A",
        text: "당장 그 사람의 업무를 내가 직접 맡아서 처리한다",
        weights: [
          { dimension: "LED", pole: "negative", value: 2 },
          { dimension: "EXE", pole: "negative", value: 1 },
        ],
      },
      {
        label: "B",
        text: "남은 팀원들과 모여 역할 재분배를 논의한다",
        weights: [
          { dimension: "LED", pole: "positive", value: 2 },
          { dimension: "RSK", pole: "negative", value: 1 },
        ],
      },
      {
        label: "C",
        text: "즉시 채용 공고를 올리고 빠르게 대체 인력을 찾는다",
        weights: [
          { dimension: "EXE", pole: "positive", value: 1 },
          { dimension: "RSK", pole: "negative", value: 1 },
          { dimension: "DEC", pole: "negative", value: 1 },
        ],
      },
      {
        label: "D",
        text: "이 기회에 조직 구조를 근본적으로 재설계한다",
        weights: [
          { dimension: "RSK", pole: "positive", value: 2 },
          { dimension: "DEC", pole: "positive", value: 1 },
        ],
      },
    ],
  },
  {
    id: 13,
    scenario: "학습 방식",
    question: "새로운 분야의 지식이 필요합니다. 당신의 학습 방법은?",
    options: [
      {
        label: "A",
        text: "관련 논문과 데이터를 체계적으로 분석한다",
        weights: [
          { dimension: "DEC", pole: "negative", value: 2 },
          { dimension: "LED", pole: "negative", value: 1 },
        ],
      },
      {
        label: "B",
        text: "해당 분야 전문가를 찾아가 직접 배운다",
        weights: [
          { dimension: "LED", pole: "positive", value: 2 },
          { dimension: "DEC", pole: "positive", value: 1 },
        ],
      },
      {
        label: "C",
        text: "일단 직접 해보면서 시행착오로 배운다",
        weights: [
          { dimension: "RSK", pole: "positive", value: 2 },
          { dimension: "EXE", pole: "negative", value: 1 },
        ],
      },
      {
        label: "D",
        text: "온라인 강의와 책으로 체계적으로 공부한다",
        weights: [
          { dimension: "RSK", pole: "negative", value: 1 },
          { dimension: "DEC", pole: "negative", value: 1 },
          { dimension: "LED", pole: "negative", value: 1 },
        ],
      },
    ],
  },
  {
    id: 14,
    scenario: "스케일업 전략",
    question:
      "제품이 PMF(Product-Market Fit)를 달성했습니다. 다음 단계로 무엇에 집중하시겠어요?",
    options: [
      {
        label: "A",
        text: "기술적 해자(moat)를 더 깊이 파서 경쟁 우위를 강화한다",
        weights: [
          { dimension: "EXE", pole: "negative", value: 2 },
          { dimension: "RSK", pole: "negative", value: 1 },
        ],
      },
      {
        label: "B",
        text: "공격적으로 마케팅하고 시장 점유율을 확대한다",
        weights: [
          { dimension: "EXE", pole: "positive", value: 2 },
          { dimension: "VAL", pole: "positive", value: 1 },
        ],
      },
      {
        label: "C",
        text: "해외 시장이나 인접 시장으로 확장을 준비한다",
        weights: [
          { dimension: "EXE", pole: "positive", value: 1 },
          { dimension: "RSK", pole: "positive", value: 1 },
          { dimension: "VAL", pole: "positive", value: 1 },
        ],
      },
      {
        label: "D",
        text: "서비스의 사회적 임팩트를 측정하고 ESG 전략을 수립한다",
        weights: [
          { dimension: "VAL", pole: "negative", value: 2 },
          { dimension: "LED", pole: "positive", value: 1 },
        ],
      },
    ],
  },
  {
    id: 15,
    scenario: "궁극적 비전",
    question: "은퇴 후 사람들이 당신을 어떻게 기억하길 원하나요?",
    options: [
      {
        label: "A",
        text: '"세상에 없던 것을 만든 사람"',
        weights: [
          { dimension: "RSK", pole: "positive", value: 2 },
          { dimension: "EXE", pole: "negative", value: 1 },
        ],
      },
      {
        label: "B",
        text: '"수많은 사람에게 기회를 준 사람"',
        weights: [
          { dimension: "VAL", pole: "negative", value: 2 },
          { dimension: "LED", pole: "positive", value: 1 },
        ],
      },
      {
        label: "C",
        text: '"위대한 기업을 만든 사람"',
        weights: [
          { dimension: "VAL", pole: "positive", value: 1 },
          { dimension: "EXE", pole: "positive", value: 1 },
          { dimension: "RSK", pole: "positive", value: 1 },
        ],
      },
      {
        label: "D",
        text: '"함께 일하면 최고의 팀을 만드는 사람"',
        weights: [
          { dimension: "LED", pole: "positive", value: 2 },
          { dimension: "VAL", pole: "negative", value: 1 },
        ],
      },
    ],
  },
];
