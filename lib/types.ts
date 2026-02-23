export type DimensionCode = "EXE" | "DEC" | "LED" | "VAL" | "RSK";

export type TypeCode =
  | "VIS"
  | "ARC"
  | "HUS"
  | "ANA"
  | "MAK"
  | "IMP"
  | "OPR"
  | "CON"
  | "INV"
  | "GRO";

export type DimensionScores = Record<DimensionCode, number>;

export interface OptionWeight {
  dimension: DimensionCode;
  pole: "positive" | "negative";
  value: number;
}

export interface QuizOption {
  label: string;
  text: string;
  weights: OptionWeight[];
}

export interface QuizQuestion {
  id: number;
  scenario: string;
  question: string;
  options: QuizOption[];
}

export interface TypeProfile {
  code: TypeCode;
  nameKo: string;
  nameEn: string;
  emoji: string;
  tagline: string;
  idealScores: DimensionScores;
  representatives: string[];
}

export type UserAnswers = Record<string, string>;

export interface TypeCandidate {
  code: TypeCode;
  similarity: number;
}

export interface AIAnalysisResult {
  primary_type: {
    code: TypeCode;
    name_ko: string;
    name_en: string;
    confidence: number;
  };
  secondary_type: {
    code: TypeCode;
    name_ko: string;
    name_en: string;
    confidence: number;
  };
  dimension_scores: DimensionScores;
  description: string;
  strengths: string[];
  weaknesses: string[];
  recommended_actions: string[];
  best_cofounder_type: {
    code: TypeCode;
    name_ko: string;
    reason: string;
  };
}

export interface QuizResult {
  id: string;
  primaryType: TypeCode;
  secondaryType: TypeCode;
  confidence: number;
  scoreExe: number;
  scoreDec: number;
  scoreLed: number;
  scoreVal: number;
  scoreRsk: number;
  description: string;
  strengths: string[];
  weaknesses: string[];
  recommendedActions: string[];
  bestCoffounderType: TypeCode;
  bestCoffounderReason: string;
  answers: UserAnswers;
}

export interface DimensionLabel {
  code: DimensionCode;
  nameKo: string;
  negativePole: string;
  positivePole: string;
}
