import { NextResponse } from "next/server";
import { z } from "zod";
import { nanoid } from "nanoid";
import { db } from "@/db";
import { quizResults } from "@/db/schema";
import {
  calculateDimensionScores,
  normalizeScores,
  getTopCandidates,
} from "@/lib/scoring";
import { analyzeWithAI } from "@/lib/openai";
import { getTypeProfile, COFOUNDER_MATCH } from "@/lib/type-profiles";
import { TypeCode, UserAnswers } from "@/lib/types";

const AnswersSchema = z.record(
  z.string().regex(/^([1-9]|1[0-5])$/),
  z.enum(["A", "B", "C", "D"])
);

const RequestSchema = z.object({
  answers: AnswersSchema.refine(
    (answers) => Object.keys(answers).length === 15,
    { message: "All 15 questions must be answered" }
  ),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = RequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const { answers } = parsed.data;

    // 1. 규칙 기반 점수 계산
    const rawScores = calculateDimensionScores(answers as UserAnswers);
    const normalized = normalizeScores(rawScores);
    const candidates = getTopCandidates(normalized, 3);

    let primaryType: TypeCode;
    let secondaryType: TypeCode;
    let confidence: number;
    let description: string;
    let strengths: string[];
    let weaknesses: string[];
    let recommendedActions: string[];
    let bestCoffounderType: TypeCode;
    let bestCoffounderReason: string;
    let finalScores = normalized;

    try {
      // 2. AI 하이브리드 분석
      const aiResult = await analyzeWithAI(
        answers as UserAnswers,
        normalized,
        candidates
      );

      primaryType = aiResult.primary_type.code;
      secondaryType = aiResult.secondary_type.code;
      confidence = aiResult.primary_type.confidence;
      description = aiResult.description;
      strengths = aiResult.strengths;
      weaknesses = aiResult.weaknesses;
      recommendedActions = aiResult.recommended_actions;
      bestCoffounderType = aiResult.best_cofounder_type.code;
      bestCoffounderReason = aiResult.best_cofounder_type.reason;
      finalScores = aiResult.dimension_scores;
    } catch {
      // 3. AI 실패 시 규칙 기반 fallback
      console.warn("AI analysis failed, falling back to rule-based");

      primaryType = candidates[0].code;
      secondaryType = candidates[1].code;
      confidence = Math.max(0.5, candidates[0].similarity);

      const profile = getTypeProfile(primaryType);
      description = `당신은 ${profile.nameKo}(${profile.nameEn})입니다. ${profile.tagline}`;
      strengths = [
        `${profile.nameKo}의 핵심 강점을 보유하고 있습니다`,
        "독자적인 관점과 접근 방식이 돋보입니다",
        "자신만의 분야에서 탁월한 성과를 낼 수 있습니다",
      ];
      weaknesses = [
        "반대 성향의 역량을 보완할 필요가 있습니다",
        "다양한 관점을 수용하는 연습이 도움됩니다",
      ];
      recommendedActions = [
        "자신의 강점을 더욱 극대화하세요",
        "부족한 부분을 보완할 팀원을 찾으세요",
        "다양한 창업가와 네트워킹하세요",
      ];

      const match = COFOUNDER_MATCH[primaryType];
      bestCoffounderType = match.code;
      bestCoffounderReason = match.reason;
    }

    // 4. DB 저장
    const id = nanoid(10);

    await db.insert(quizResults).values({
      id,
      primaryType,
      secondaryType,
      confidence,
      scoreExe: finalScores.EXE,
      scoreDec: finalScores.DEC,
      scoreLed: finalScores.LED,
      scoreVal: finalScores.VAL,
      scoreRsk: finalScores.RSK,
      description,
      strengths,
      weaknesses,
      recommendedActions,
      bestCoffounderType,
      bestCoffounderReason,
      answers,
    });

    return NextResponse.json({ id });
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
