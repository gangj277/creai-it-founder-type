import { QUESTIONS } from "./questions";
import { TYPE_PROFILES } from "./type-profiles";
import { DimensionCode, DimensionScores, TypeCandidate, UserAnswers } from "./types";

const DIMENSIONS: DimensionCode[] = ["EXE", "DEC", "LED", "VAL", "RSK"];

export function calculateDimensionScores(answers: UserAnswers): DimensionScores {
  const scores: DimensionScores = { EXE: 0, DEC: 0, LED: 0, VAL: 0, RSK: 0 };

  for (const question of QUESTIONS) {
    const answer = answers[String(question.id)];
    if (!answer) continue;

    const option = question.options.find((o) => o.label === answer);
    if (!option) continue;

    for (const weight of option.weights) {
      // positive pole = +value, negative pole = -value
      const sign = weight.pole === "positive" ? 1 : -1;
      scores[weight.dimension] += sign * weight.value;
    }
  }

  return scores;
}

export function normalizeScores(scores: DimensionScores): DimensionScores {
  const MAX_RAW = 6;
  return {
    EXE: scores.EXE / MAX_RAW,
    DEC: scores.DEC / MAX_RAW,
    LED: scores.LED / MAX_RAW,
    VAL: scores.VAL / MAX_RAW,
    RSK: scores.RSK / MAX_RAW,
  };
}

function cosineSimilarity(a: DimensionScores, b: DimensionScores): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (const dim of DIMENSIONS) {
    dot += a[dim] * b[dim];
    normA += a[dim] ** 2;
    normB += b[dim] ** 2;
  }

  const denominator = Math.sqrt(normA) * Math.sqrt(normB);
  if (denominator === 0) return 0;
  return dot / denominator;
}

export function rankTypes(normalizedScores: DimensionScores): TypeCandidate[] {
  return TYPE_PROFILES.map((profile) => ({
    code: profile.code,
    similarity: Math.round(cosineSimilarity(normalizedScores, profile.idealScores) * 100) / 100,
  })).sort((a, b) => b.similarity - a.similarity);
}

export function getTopCandidates(
  normalizedScores: DimensionScores,
  count: number = 3
): TypeCandidate[] {
  return rankTypes(normalizedScores).slice(0, count);
}
