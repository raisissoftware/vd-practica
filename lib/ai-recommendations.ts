import "server-only";

/**
 * AI-powered recommendation generator for questionnaire results.
 *
 * Uses Google Gemini via the AI SDK **only if** a (free) API key is configured
 * in the environment (`GOOGLE_GENERATIVE_AI_API_KEY` or `GEMINI_API_KEY`).
 * Google's Gemini API has a generous free tier, so this costs nothing.
 *
 * If no key is set, or the call fails/times out, it returns `null` and the
 * caller falls back to the built-in local recommendation engine — so the app
 * always works with zero configuration and zero cost.
 */

export interface RecommendationContext {
  title: string;
  score: number;
  level: string;
  categories: { subject: string; value: number }[];
  answers: { question: string; answer: string }[];
}

function hasApiKey(): boolean {
  return Boolean(
    process.env.GOOGLE_GENERATIVE_AI_API_KEY || process.env.GEMINI_API_KEY,
  );
}

function buildPrompt(ctx: RecommendationContext): string {
  const cats = ctx.categories.length
    ? ctx.categories.map((c) => `- ${c.subject}: ${c.value}%`).join("\n")
    : "(fără scoruri pe categorii)";
  const ans = ctx.answers.length
    ? ctx.answers.map((a) => `- ${a.question} → ${a.answer}`).join("\n")
    : "(fără răspunsuri detaliate)";

  return `Ești un consultant expert în digitalizarea IMM-urilor din România.
Pe baza rezultatelor evaluării de mai jos, oferă 4 recomandări concrete, personalizate și acționabile, în limba română.

Reguli stricte:
- Fiecare recomandare este o singură propoziție clară, la persoana a II-a (adresează-te companiei cu "tu").
- Fii specific și practic (menționează instrumente, pași sau beneficii concrete când e relevant).
- NU folosi numerotare, marcatori sau titluri.
- Returnează DOAR cele 4 recomandări, câte una pe fiecare linie, nimic altceva.

Chestionar: ${ctx.title}
Scor general de maturitate digitală: ${ctx.score}% (nivel: ${ctx.level})

Scoruri pe categorii:
${cats}

Răspunsuri relevante:
${ans}`;
}

/** Returns AI-generated recommendations, or null to trigger the local fallback. */
export async function generateAiRecommendations(
  ctx: RecommendationContext,
): Promise<string[] | null> {
  if (!hasApiKey()) return null;

  // Candidate models, tried in order — free-tier quotas vary per project/model,
  // so we fall through to the next model if one is unavailable or rate-limited.
  const MODELS = ["gemini-2.0-flash-lite", "gemini-2.0-flash"];

  try {
    // Imported lazily so the module is only loaded when a key is present.
    const [{ generateText }, { google }] = await Promise.all([
      import("ai"),
      import("@ai-sdk/google"),
    ]);

    const prompt = buildPrompt(ctx);

    for (const modelId of MODELS) {
      try {
        const result = await Promise.race([
          generateText({
            model: google(modelId),
            prompt,
            temperature: 0.6,
            maxRetries: 0, // fail fast — we fall back to the next model / local engine
          }),
          new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error("AI timeout")), 8000),
          ),
        ]);

        const text = (result as { text: string }).text ?? "";
        const lines = text
          .split("\n")
          .map((l) => l.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, "").trim())
          .filter((l) => l.length > 12);

        if (lines.length > 0) return lines.slice(0, 5);
      } catch (modelErr: any) {
        // Try the next model on quota/availability errors; otherwise stop.
        const msg = String(modelErr?.message ?? modelErr);
        const retryable = /quota|rate|429|not found|unavailable|permission|timeout|limit/i.test(msg);
        console.error(`[AI_RECOMMENDATIONS] model ${modelId} failed:`, msg.slice(0, 160));
        if (!retryable) break;
      }
    }

    return null;
  } catch (err) {
    console.error("[AI_RECOMMENDATIONS] fallback to local engine:", err);
    return null;
  }
}
