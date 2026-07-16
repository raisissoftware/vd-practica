/**
 * - Deletes the junk "teste1" draft questionnaire.
 * - Translates the "digital-maturity-assessment" questionnaire to Romanian
 *   (title, description, question texts, options, and spider categories).
 * Run with: node scripts/cleanup-and-translate.mjs
 */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const OPTIONS_RO = ["Niciodată", "Rar", "Uneori", "Frecvent", "Mereu"];

// Ordered translation for digital-maturity-assessment (by question order).
const TRANSLATED = [
  { order: 1, text: "Compania ta folosește infrastructură în cloud?", spiderCategory: "Infrastructură", spiderAxisLabel: "Cloud" },
  { order: 2, text: "Sistemele companiei sunt administrate centralizat?", spiderCategory: "Infrastructură", spiderAxisLabel: "Administrare" },
  { order: 3, text: "Folosiți autentificare cu doi factori (MFA)?", spiderCategory: "Securitate", spiderAxisLabel: "MFA" },
  { order: 4, text: "Angajații sunt instruiți privind securitatea cibernetică?", spiderCategory: "Securitate", spiderAxisLabel: "Instruire" },
  { order: 5, text: "Procesele repetitive sunt automatizate?", spiderCategory: "Automatizare", spiderAxisLabel: "Procese" },
  { order: 6, text: "Folosiți instrumente de automatizare a fluxurilor de lucru?", spiderCategory: "Automatizare", spiderAxisLabel: "Unelte" },
  { order: 7, text: "Angajații sunt instruiți în utilizarea instrumentelor digitale?", spiderCategory: "Competențe Digitale", spiderAxisLabel: "Competențe" },
  { order: 8, text: "Echipele colaborează folosind platforme moderne?", spiderCategory: "Competențe Digitale", spiderAxisLabel: "Colaborare" },
  { order: 9, text: "Datele companiei sunt centralizate?", spiderCategory: "Date & Analiză", spiderAxisLabel: "Centralizare" },
  { order: 10, text: "Folosiți dashboard-uri de analiză a datelor?", spiderCategory: "Date & Analiză", spiderAxisLabel: "Analiză" },
];

async function main() {
  // 1. Delete "teste1"
  const teste1 = await prisma.questionnaire.findUnique({ where: { slug: "teste1" } });
  if (teste1) {
    await prisma.questionnaire.delete({ where: { id: teste1.id } });
    console.log('🗑️  Deleted "teste1".');
  } else {
    console.log('⏩ No "teste1" to delete.');
  }

  // 2. Translate digital-maturity-assessment
  const dma = await prisma.questionnaire.findUnique({
    where: { slug: "digital-maturity-assessment" },
    include: { questions: { orderBy: { order: "asc" } } },
  });

  if (!dma) {
    console.log('⏩ "digital-maturity-assessment" not found.');
  } else {
    await prisma.questionnaire.update({
      where: { id: dma.id },
      data: {
        title: "Evaluare Maturitate Digitală (Radar)",
        description:
          "Evaluează organizația ta pe 5 dimensiuni digitale și primește un radar vizual cu nivelul de maturitate pe fiecare zonă.",
      },
    });

    for (const q of dma.questions) {
      const t = TRANSLATED.find((x) => x.order === q.order);
      if (!t) continue;
      await prisma.question.update({
        where: { id: q.id },
        data: {
          text: t.text,
          options: OPTIONS_RO,
          spiderCategory: t.spiderCategory,
          spiderAxisLabel: t.spiderAxisLabel,
        },
      });
    }
    console.log(`✅ Translated "Evaluare Maturitate Digitală (Radar)" (${dma.questions.length} întrebări) to Romanian.`);
  }

  const all = await prisma.questionnaire.findMany({
    select: { slug: true, title: true, status: true, showSpiderChart: true, _count: { select: { questions: true } } },
    orderBy: { createdAt: "asc" },
  });
  console.log("\n📋 Questionnaires now:");
  all.forEach((q) => console.log(`  - [${q.status}] ${q.title} (${q.slug}) | spider: ${q.showSpiderChart} | ${q._count.questions} întrebări`));

  await prisma.$disconnect();
  console.log("\n✅ Done.");
}

main().catch(async (err) => {
  console.error("❌ Failed:", err);
  await prisma.$disconnect();
  process.exit(1);
});
