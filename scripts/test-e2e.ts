/**
 * End-to-End Test Script
 *
 * Tests the full flow:
 * 1. Landing page loads
 * 2. Quiz page loads
 * 3. Submit answers to /api/analyze
 * 4. Verify result page exists
 * 5. Verify OG image endpoint
 *
 * Usage: npx tsx scripts/test-e2e.ts
 */

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

// Sample answers: all A's (will produce a valid result)
const SAMPLE_ANSWERS: Record<string, string> = {
  "1": "A",
  "2": "B",
  "3": "C",
  "4": "A",
  "5": "C",
  "6": "A",
  "7": "C",
  "8": "A",
  "9": "D",
  "10": "A",
  "11": "C",
  "12": "D",
  "13": "C",
  "14": "A",
  "15": "A",
};

async function test(name: string, fn: () => Promise<void>) {
  try {
    await fn();
    console.log(`✅ ${name}`);
  } catch (error) {
    console.error(`❌ ${name}`);
    console.error(`   ${error instanceof Error ? error.message : error}`);
    process.exitCode = 1;
  }
}

async function main() {
  console.log(`\n🧪 E2E Test — ${BASE_URL}\n`);

  // 1. Landing page
  await test("GET / — Landing page loads", async () => {
    const res = await fetch(`${BASE_URL}/`);
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const html = await res.text();
    if (!html.includes("창업가")) throw new Error("Missing content");
  });

  // 2. Quiz page
  await test("GET /quiz — Quiz page loads", async () => {
    const res = await fetch(`${BASE_URL}/quiz`);
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const html = await res.text();
    if (!html.includes("창업가 유형 테스트")) throw new Error("Missing quiz title");
  });

  // 3. API: invalid request
  await test("POST /api/analyze — Rejects invalid body", async () => {
    const res = await fetch(`${BASE_URL}/api/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers: { "1": "A" } }),
    });
    if (res.status !== 400) throw new Error(`Expected 400, got ${res.status}`);
  });

  // 4. API: valid request
  let resultId: string | null = null;

  await test("POST /api/analyze — Returns result ID", async () => {
    const res = await fetch(`${BASE_URL}/api/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers: SAMPLE_ANSWERS }),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Status ${res.status}: ${text}`);
    }
    const data = await res.json();
    if (!data.id || typeof data.id !== "string") {
      throw new Error(`Invalid response: ${JSON.stringify(data)}`);
    }
    resultId = data.id;
    console.log(`   Result ID: ${resultId}`);
  });

  if (!resultId) {
    console.error("\n⛔ Cannot continue without result ID\n");
    process.exit(1);
  }

  // 5. Result page
  await test(`GET /result/${resultId} — Result page loads`, async () => {
    const res = await fetch(`${BASE_URL}/result/${resultId}`);
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const html = await res.text();
    if (!html.includes("창업가")) throw new Error("Missing result content");
  });

  // 6. OG image
  await test(
    `GET /result/${resultId}/opengraph-image — OG image renders`,
    async () => {
      const res = await fetch(`${BASE_URL}/result/${resultId}/opengraph-image`);
      if (!res.ok) throw new Error(`Status ${res.status}`);
      const contentType = res.headers.get("content-type");
      if (!contentType?.includes("image")) {
        throw new Error(`Expected image, got ${contentType}`);
      }
    }
  );

  // 7. 404 for non-existent result
  await test("GET /result/nonexistent — Returns 404", async () => {
    const res = await fetch(`${BASE_URL}/result/nonexistent123`);
    if (res.status !== 404) throw new Error(`Expected 404, got ${res.status}`);
  });

  console.log("\n🎉 All tests completed!\n");
}

main().catch(console.error);
