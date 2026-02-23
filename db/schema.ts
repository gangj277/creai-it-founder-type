import {
  pgTable,
  text,
  real,
  timestamp,
  jsonb,
  index,
} from "drizzle-orm/pg-core";

export const quizResults = pgTable(
  "quiz_results",
  {
    id: text("id").primaryKey(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),

    // 유형 결과
    primaryType: text("primary_type").notNull(),
    secondaryType: text("secondary_type").notNull(),
    confidence: real("confidence").notNull(),

    // 5차원 점수
    scoreExe: real("score_exe").notNull(),
    scoreDec: real("score_dec").notNull(),
    scoreLed: real("score_led").notNull(),
    scoreVal: real("score_val").notNull(),
    scoreRsk: real("score_rsk").notNull(),

    // AI 생성 텍스트
    description: text("description").notNull(),
    strengths: text("strengths").array().notNull(),
    weaknesses: text("weaknesses").array().notNull(),
    recommendedActions: text("recommended_actions").array().notNull(),
    bestCoffounderType: text("best_cofounder_type").notNull(),
    bestCoffounderReason: text("best_cofounder_reason").notNull(),

    // 원본 답변
    answers: jsonb("answers").notNull(),
  },
  (table) => [
    index("idx_results_type").on(table.primaryType),
    index("idx_results_created").on(table.createdAt),
  ]
);
