/**
 * Setup script:
 *   - Deletes the junk "test" questionnaire (cascades to its questions/answers).
 *   - Creates functional Romanian digitalization questionnaires (spider-chart enabled).
 *
 * Idempotent: existing questionnaires (matched by slug) are skipped.
 * Run with: node scripts/setup-questionnaires.mjs
 */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// 5-point Likert scale, ordered worst -> best. The scoring API maps option
// position to a 1-5 score, so ordering is what matters.
const SCALE = ["Deloc", "Rar", "Uneori", "Frecvent", "Complet"];

const s = (text, spiderCategory, spiderAxisLabel, order) => ({
  type: "SINGLE_CHOICE",
  text,
  options: SCALE,
  required: true,
  order,
  spiderCategory,
  spiderAxisLabel,
  spiderScoreContribution: 5,
});

// ── Questionnaire A: full 360° maturity across 5 dimensions ──────────────────
const q360 = {
  slug: "evaluare-digitala-360",
  title: "Evaluare Maturitate Digitală 360°",
  description:
    "Evaluează compania ta pe 5 dimensiuni cheie ale digitalizării și primește un radar vizual cu punctele forte și zonele de îmbunătățit.",
  status: "PUBLISHED",
  category: "Evaluare completă",
  estimatedMinutes: 5,
  showSpiderChart: true,
  questions: [
    s("Compania utilizează servicii de infrastructură în cloud (Google Cloud, Microsoft Azure, AWS)?", "Infrastructură", "Cloud", 1),
    s("Aplicațiile și sistemele companiei sunt administrate și actualizate centralizat?", "Infrastructură", "Administrare", 2),
    s("Folosiți autentificare în doi pași (2FA/MFA) pentru conturile importante?", "Securitate", "2FA", 3),
    s("Angajații sunt instruiți periodic privind riscurile de securitate (phishing, parole)?", "Securitate", "Instruire", 4),
    s("Procesele repetitive (facturare, raportare, notificări) sunt automatizate?", "Automatizare", "Procese", 5),
    s("Folosiți instrumente de automatizare a fluxurilor de lucru (Zapier, Make, Power Automate)?", "Automatizare", "Unelte", 6),
    s("Echipa folosește cu ușurință instrumentele digitale necesare activității zilnice?", "Competențe Digitale", "Utilizare", 7),
    s("Colaborați prin platforme moderne (Microsoft 365, Google Workspace, Slack)?", "Competențe Digitale", "Colaborare", 8),
    s("Datele companiei sunt centralizate și accesibile într-un singur loc?", "Date & Analiză", "Centralizare", 9),
    s("Folosiți rapoarte sau dashboard-uri pentru a lua decizii pe baza datelor?", "Date & Analiză", "Analiză", 10),
  ],
};

// ── Questionnaire B: automation readiness (4 dimensions) ─────────────────────
const qAuto = {
  slug: "pregatit-pentru-automatizare",
  title: "Ești Pregătit pentru Automatizare?",
  description:
    "Descoperă cât de pregătită este afacerea ta pentru automatizarea proceselor și unde poți economisi cel mai mult timp.",
  status: "PUBLISHED",
  category: "Automatizare",
  estimatedMinutes: 4,
  showSpiderChart: true,
  questions: [
    s("Ai identificat clar procesele repetitive care consumă cel mai mult timp în echipă?", "Automatizare", "Identificare", 1),
    s("Sarcinile administrative (facturi, emailuri, rapoarte) sunt deja parțial automatizate?", "Automatizare", "Procese", 2),
    s("Sistemele pe care le folosiți (CRM, contabilitate, email) sunt conectate între ele?", "Infrastructură", "Integrare", 3),
    s("Datele necesare automatizării sunt structurate și accesibile digital?", "Date & Analiză", "Structură", 4),
    s("Măsori și urmărești rezultatele proceselor prin indicatori (KPI)?", "Date & Analiză", "KPI", 5),
    s("Echipa este deschisă și pregătită să adopte instrumente noi de lucru?", "Competențe Digitale", "Adopție", 6),
    s("Există în companie o persoană responsabilă cu inițiativele de digitalizare?", "Competențe Digitale", "Ownership", 7),
    s("Ai un buget alocat pentru instrumente de automatizare în următoarele 6 luni?", "Infrastructură", "Buget", 8),
  ],
};

async function upsertQuestionnaire(def) {
  const existing = await prisma.questionnaire.findUnique({ where: { slug: def.slug } });
  if (existing) {
    console.log(`⏩ Already exists: ${def.title} (${def.slug})`);
    return;
  }
  const created = await prisma.questionnaire.create({
    data: {
      slug: def.slug,
      title: def.title,
      description: def.description,
      status: def.status,
      category: def.category,
      estimatedMinutes: def.estimatedMinutes,
      showSpiderChart: def.showSpiderChart,
    },
  });
  for (const q of def.questions) {
    await prisma.question.create({
      data: {
        questionnaireId: created.id,
        type: q.type,
        text: q.text,
        options: q.options ?? undefined,
        required: q.required,
        order: q.order,
        spiderCategory: q.spiderCategory,
        spiderAxisLabel: q.spiderAxisLabel,
        spiderScoreContribution: q.spiderScoreContribution,
      },
    });
  }
  console.log(`✅ Created: ${def.title} (${def.slug}) — ${def.questions.length} întrebări`);
}

async function main() {
  console.log("🧹 Cleaning up + seeding questionnaires...\n");

  // Delete the junk "test" questionnaire (cascades to questions/answers; leads -> null).
  const test = await prisma.questionnaire.findUnique({ where: { slug: "test" } });
  if (test) {
    await prisma.questionnaire.delete({ where: { id: test.id } });
    console.log('🗑️  Deleted questionnaire "test".');
  } else {
    console.log('⏩ No "test" questionnaire to delete.');
  }

  await upsertQuestionnaire(q360);
  await upsertQuestionnaire(qAuto);

  const all = await prisma.questionnaire.findMany({
    select: { slug: true, title: true, status: true, showSpiderChart: true, _count: { select: { questions: true } } },
    orderBy: { createdAt: "asc" },
  });
  console.log("\n📋 Questionnaires now in DB:");
  all.forEach((q) =>
    console.log(`  - [${q.status}] ${q.title} (${q.slug}) | spider: ${q.showSpiderChart} | ${q._count.questions} întrebări`),
  );

  await prisma.$disconnect();
  console.log("\n✅ Done.");
}

main().catch(async (err) => {
  console.error("❌ Failed:", err);
  await prisma.$disconnect();
  process.exit(1);
});
