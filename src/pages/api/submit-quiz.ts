// src/pages/api/submit-quiz.ts
import type { APIRoute } from 'astro';
import { prisma } from '../../lib/prisma';
import { analyzeQuestionnaireWithAI } from '../../lib/aiService';

export const POST: APIRoute = async ({ request, cookies }) => {
  try {
    const body = await request.json();
    const { questionnaireId, answers, selectedModules } = body;

    if (!answers || answers.length === 0) {
      return new Response(JSON.stringify({ error: 'Răspunsuri lipsă.' }), { status: 400 });
    }

    // 1. Preluăm questionnaire-ul
    const questionnaire = await prisma.questionnaire.findUnique({
      where: { id: questionnaireId },
      include: { questions: true }
    });

    if (!questionnaire) {
      return new Response(JSON.stringify({ error: 'Chestionarul nu a fost găsit.' }), { status: 404 });
    }
    
    // 2. Calculăm scorul folosind logica de scor normalizat și ponderat pe module
    const questionMap = new Map();
    questionnaire.questions.forEach((q: any) => {
      questionMap.set(q.id, q);
    });

    const moduleScores: Record<string, { sum: number, max: number, weight: number }> = {};
    let customSum = 0;
    let customCount = 0;

    const answersContext: any[] = [];

    answers.forEach((ans: any) => {
      const q = questionMap.get(ans.questionId);
      if (!q) return;

      const match = ans.value ? ans.value.match(/Scor\s*([1-5])/i) : null;
      const score = match ? parseInt(match[1], 10) : 3;

      answersContext.push({
        questionText: q.text,
        module: q.isCustom ? "Întrebări Personalizate" : q.module,
        score: score,
        answerValue: ans.value
      });

      if (q.isCustom) {
        customSum += score;
        customCount++;
      } else if (q.module) {
        const mod = q.module;
        if (!moduleScores[mod]) {
          moduleScores[mod] = { sum: 0, max: 0, weight: q.weight || 1 };
        }
        moduleScores[mod].sum += score;
        moduleScores[mod].max += 5; // Max score per question is 5
      }
    });

    // Calculate final weighted score
    let totalWeightedScore = 0;
    let totalWeight = 0;

    for (const mod in moduleScores) {
      const data = moduleScores[mod];
      if (data.max > 0) {
        const normalizedScore = (data.sum / data.max) * 100; // e.g. 80%
        totalWeightedScore += normalizedScore * data.weight;
        totalWeight += data.weight;
      }
    }

    let finalScorePercentage = 0;
    if (totalWeight > 0) {
      finalScorePercentage = totalWeightedScore / totalWeight; // e.g. 75.5%
    } else if (customCount > 0) {
      // Only custom questions answered
      finalScorePercentage = (customSum / (customCount * 5)) * 100;
    }

    const finalScoreDisplay = parseFloat(finalScorePercentage.toFixed(2));

    let level = "Reactiv";
    if (finalScoreDisplay > 20 && finalScoreDisplay <= 40) level = "Emergent";
    else if (finalScoreDisplay > 40 && finalScoreDisplay <= 60) level = "Structurat";
    else if (finalScoreDisplay > 60 && finalScoreDisplay <= 80) level = "Avansat";
    else if (finalScoreDisplay > 80) level = "Strategic";

    // 3. Apelăm AI-ul
    // Apelăm AI-ul. Forțăm tipul la 'any' pentru a evita erorile dacă funcția returnează void
    const aiAnalysis: any = await analyzeQuestionnaireWithAI(answersContext);

    // Convertim datele în string sigur, adaugand moduleScores pentru a le afisa pe pagina de rezultate
    const aiDataToSave = {
      ...aiAnalysis,
      moduleScores: moduleScores,
      customScores: customCount > 0 ? { sum: customSum, max: customCount * 5 } : null,
      answersContext: answersContext,
      error: aiAnalysis ? undefined : "Fără analiză"
    };
    const aiDataString = JSON.stringify(aiDataToSave);

    // Verificăm dacă utilizatorul este logat în acest moment
    let sessionUserId = null;
    const sessionToken = cookies.get("auth_token")?.value;
    if (sessionToken) {
      const session = await prisma.session.findUnique({
        where: { id: sessionToken }
      });
      if (session && session.expiresAt > new Date()) {
        sessionUserId = session.userId;
      }
    }

    // 4. Salvăm rezultatul
    // Folosim 'as any' pentru a ignora erorile de tip TypeScript care te blochează
    const savedResult = await (prisma.quizResult as any).create({
      data: {
        questionnaireId: questionnaireId,
        score: finalScoreDisplay,
        level: level,
        aiData: aiDataString,
        userId: sessionUserId, // Attach user directly if logged in
      }
    });

    // 5. Setăm cookie-urile
    cookies.set("quiz_completed", "true", { path: "/" });
    cookies.set("last_result_id", savedResult.id, { path: "/" });

    return new Response(JSON.stringify({ 
      success: true, 
      overallScore: finalScoreDisplay, 
      level: level
    }), { status: 200 });

  } catch (error: any) {
    console.error('Submit Quiz Error:', error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
};