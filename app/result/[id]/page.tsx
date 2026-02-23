import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { quizResults } from "@/db/schema";
import { TypeCode, DimensionScores } from "@/lib/types";
import { getTypeProfile } from "@/lib/type-profiles";
import ResultCard from "@/components/result/ResultCard";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const results = await db
    .select()
    .from(quizResults)
    .where(eq(quizResults.id, id))
    .limit(1);

  if (results.length === 0) {
    return { title: "결과를 찾을 수 없습니다" };
  }

  const result = results[0];
  const profile = getTypeProfile(result.primaryType as TypeCode);

  return {
    title: `${profile.nameKo} | 당신은 어떤 창업가 형인가요?`,
    description: result.description,
    openGraph: {
      title: `나의 창업가 유형: ${profile.nameKo} ${profile.emoji}`,
      description: `"${profile.tagline}" — 당신은 어떤 창업가 형인가요?`,
    },
  };
}

export default async function ResultPage({ params }: PageProps) {
  const { id } = await params;
  const results = await db
    .select()
    .from(quizResults)
    .where(eq(quizResults.id, id))
    .limit(1);

  if (results.length === 0) {
    notFound();
  }

  const result = results[0];

  const scores: DimensionScores = {
    EXE: result.scoreExe,
    DEC: result.scoreDec,
    LED: result.scoreLed,
    VAL: result.scoreVal,
    RSK: result.scoreRsk,
  };

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const shareUrl = `${baseUrl}/result/${id}`;

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #050a18 0%, #081020 40%, #050a18 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient background effects */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        {/* Top-right blue ambient orb */}
        <div
          style={{
            position: "absolute",
            top: "-10%",
            right: "-15%",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(37, 99, 235, 0.06) 0%, transparent 70%)",
          }}
        />
        {/* Bottom-left sky-blue ambient orb */}
        <div
          style={{
            position: "absolute",
            bottom: "-10%",
            left: "-15%",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(56, 189, 248, 0.04) 0%, transparent 70%)",
          }}
        />
        {/* Fine dot grid overlay for texture */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.012,
            backgroundImage:
              "radial-gradient(circle, #e8edf8 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      {/* Content area */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          padding: "40px 16px 24px",
          maxWidth: "100%",
        }}
      >
        <ResultCard
          primaryType={result.primaryType as TypeCode}
          secondaryType={result.secondaryType as TypeCode}
          confidence={result.confidence}
          description={result.description}
          strengths={result.strengths as string[]}
          weaknesses={result.weaknesses as string[]}
          recommendedActions={result.recommendedActions as string[]}
          bestCoffounderType={result.bestCoffounderType as TypeCode}
          bestCoffounderReason={result.bestCoffounderReason}
          scores={scores}
          shareUrl={shareUrl}
        />
      </div>
    </main>
  );
}
