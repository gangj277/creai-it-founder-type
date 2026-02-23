import { TypeProfile, TypeCode, DimensionLabel } from "./types";

export const TYPE_PROFILES: TypeProfile[] = [
  {
    code: "VIS",
    nameKo: "비전 제시형",
    nameEn: "The Visionary",
    emoji: "\uD83D\uDD2D",
    tagline: "미래를 보는 눈으로 세상을 바꾸는 사람",
    idealScores: { EXE: 0.0, DEC: 0.7, LED: 0.5, VAL: -0.3, RSK: 0.9 },
    representatives: ["일론 머스크", "손정의"],
  },
  {
    code: "ARC",
    nameKo: "설계자형",
    nameEn: "The Architect",
    emoji: "\uD83C\uDFD7\uFE0F",
    tagline: "완벽한 시스템을 설계하는 마스터 빌더",
    idealScores: { EXE: -0.9, DEC: -0.7, LED: -0.7, VAL: 0.0, RSK: 0.0 },
    representatives: ["래리 페이지", "리누스 토르발즈"],
  },
  {
    code: "HUS",
    nameKo: "허슬러형",
    nameEn: "The Hustler",
    emoji: "\u26A1",
    tagline: "불가능을 모르는 실행의 화신",
    idealScores: { EXE: 0.8, DEC: 0.3, LED: 0.8, VAL: 0.5, RSK: 0.5 },
    representatives: ["게리 바이너척", "사라 블레이클리"],
  },
  {
    code: "ANA",
    nameKo: "전략 분석형",
    nameEn: "The Analyst",
    emoji: "\uD83C\uDFAF",
    tagline: "데이터 속에서 승리의 공식을 찾는 전략가",
    idealScores: { EXE: 0.3, DEC: -0.9, LED: -0.2, VAL: 0.3, RSK: -0.6 },
    representatives: ["워런 버핏", "피터 틸"],
  },
  {
    code: "MAK",
    nameKo: "메이커형",
    nameEn: "The Maker",
    emoji: "\uD83D\uDD27",
    tagline: "손으로 직접 만들어야 직성이 풀리는 장인",
    idealScores: { EXE: -0.8, DEC: 0.0, LED: -0.8, VAL: 0.0, RSK: 0.7 },
    representatives: ["스티브 워즈니악", "마크 저커버그(초기)"],
  },
  {
    code: "IMP",
    nameKo: "임팩트 추구형",
    nameEn: "The Changemaker",
    emoji: "\uD83C\uDF0D",
    tagline: "이익보다 의미를 좇는 세상의 변화 메이커",
    idealScores: { EXE: 0.0, DEC: 0.2, LED: 0.6, VAL: -0.9, RSK: 0.4 },
    representatives: ["무하마드 유누스", "블레이크 마이코스키"],
  },
  {
    code: "OPR",
    nameKo: "운영 최적화형",
    nameEn: "The Operator",
    emoji: "\u2699\uFE0F",
    tagline: "카오스를 질서로 바꾸는 운영의 마에스트로",
    idealScores: { EXE: 0.4, DEC: -0.6, LED: 0.0, VAL: 0.4, RSK: -0.9 },
    representatives: ["팀 쿡", "셰릴 샌드버그"],
  },
  {
    code: "CON",
    nameKo: "커넥터형",
    nameEn: "The Connector",
    emoji: "\uD83D\uDD17",
    tagline: "사람을 연결해 새로운 가치를 만드는 허브",
    idealScores: { EXE: 0.5, DEC: 0.2, LED: 0.9, VAL: -0.4, RSK: 0.0 },
    representatives: ["리드 호프만", "오프라 윈프리"],
  },
  {
    code: "INV",
    nameKo: "발명가형",
    nameEn: "The Inventor",
    emoji: "\uD83D\uDCA1",
    tagline: "세상에 없던 것을 처음으로 만들어내는 혁신가",
    idealScores: { EXE: -0.6, DEC: -0.5, LED: -0.5, VAL: -0.2, RSK: 0.9 },
    representatives: ["니콜라 테슬라", "딘 카멘"],
  },
  {
    code: "GRO",
    nameKo: "성장 해커형",
    nameEn: "The Growth Hacker",
    emoji: "\uD83D\uDCC8",
    tagline: "지표의 마법사, 성장의 방정식을 푸는 해커",
    idealScores: { EXE: 0.7, DEC: -0.7, LED: 0.2, VAL: 0.6, RSK: 0.5 },
    representatives: ["숀 엘리스", "앤드류 첸"],
  },
];

export const DIMENSION_LABELS: DimensionLabel[] = [
  {
    code: "EXE",
    nameKo: "실행 스타일",
    negativePole: "Builder",
    positivePole: "Scaler",
  },
  {
    code: "DEC",
    nameKo: "의사결정",
    negativePole: "Analyst",
    positivePole: "Intuitive",
  },
  {
    code: "LED",
    nameKo: "리더십",
    negativePole: "Solo",
    positivePole: "Team",
  },
  {
    code: "VAL",
    nameKo: "가치 지향",
    negativePole: "Impact",
    positivePole: "Profit",
  },
  {
    code: "RSK",
    nameKo: "리스크 태도",
    negativePole: "Optimizer",
    positivePole: "Pioneer",
  },
];

export const COFOUNDER_MATCH: Record<TypeCode, { code: TypeCode; reason: string }> = {
  VIS: { code: "OPR", reason: "비전을 체계적으로 실행할 파트너" },
  ARC: { code: "HUS", reason: "제품을 시장에 알릴 파트너" },
  HUS: { code: "ARC", reason: "실행력에 전략과 기술을 더할 파트너" },
  ANA: { code: "VIS", reason: "분석력에 추진력을 더할 파트너" },
  MAK: { code: "CON", reason: "제품을 세상에 연결할 파트너" },
  IMP: { code: "GRO", reason: "임팩트를 지속가능하게 성장시킬 파트너" },
  OPR: { code: "VIS", reason: "안정적 운영에 혁신을 줄 파트너" },
  CON: { code: "MAK", reason: "연결한 기회를 실체로 구현할 파트너" },
  INV: { code: "HUS", reason: "발명을 시장에 연결할 파트너" },
  GRO: { code: "MAK", reason: "성장 엔진 위에 강한 제품을 올릴 파트너" },
};

export function getTypeProfile(code: TypeCode): TypeProfile {
  return TYPE_PROFILES.find((p) => p.code === code)!;
}
