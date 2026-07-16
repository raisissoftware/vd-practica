/**
 * One-off seed script: creates default questionnaires if they don't exist.
 * Run with: node scripts/seed-questionnaires.mjs
 */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const romanianQuestions = [
  { type: "SINGLE_CHOICE", text: "Cât timp alocă echipa ta zilnic pentru task-uri manuale și introducere de date?", options: ["Mai puțin de 1 oră", "Între 1 și 3 ore", "Mai mult de 3 ore", "Nu știu exact"], required: true, order: 1 },
  { type: "SINGLE_CHOICE", text: "Care este principalul domeniu de activitate al companiei tale?", options: ["Servicii", "Comerț / Retail", "Producție", "Construcții", "Horeca", "Altul"], required: true, order: 2 },
  { type: "RATING", text: "Pe o scară de la 1 la 5, cât de digitalizate sunt procesele interne ale companiei în prezent?", options: null, required: true, order: 3 },
  { type: "MULTIPLE_CHOICE", text: "Ce instrumente folosiți pentru managementul clienților (CRM) și vânzări?", options: ["Excel / Spreadsheet", "CRM dedicat (ex: HubSpot, Salesforce, Pipedrive)", "Agendă fizică / Notițe pe hârtie", "Email / WhatsApp", "Niciunul / Nu avem un flux organizat"], required: true, order: 4 },
  { type: "SINGLE_CHOICE", text: "Cum gestionați documentele, contractele și facturile companiei?", options: ["Fizic (pe hârtie, în dosare și bibliorafturi)", "Stocare în Cloud (Google Drive, Dropbox, OneDrive)", "Server local partajat în rețea (Shared Folder / NAS)", "Sistem dedicat de Document Management (DMS / ERP)"], required: true, order: 5 },
  { type: "TEXT", text: "Care este principalul blocaj sau provocare în implementarea noilor tehnologii în compania ta?", options: null, required: false, order: 6 },
  { type: "SINGLE_CHOICE", text: "Care este bugetul estimativ pe care compania l-ar putea aloca pentru digitalizare în următoarele 6 luni?", options: ["Sub 1.000 EUR", "1.000 - 5.000 EUR", "5.000 - 15.000 EUR", "Peste 15.000 EUR"], required: true, order: 7 },
];

const digitalMaturityQuestions = [
  { type: "SINGLE_CHOICE", text: "Does your company use cloud infrastructure?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"], required: true, order: 1, spiderCategory: "Infrastructure", spiderAxisLabel: "Cloud", spiderScoreContribution: 5 },
  { type: "SINGLE_CHOICE", text: "Are your systems centrally managed?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"], required: true, order: 2, spiderCategory: "Infrastructure", spiderAxisLabel: "Management", spiderScoreContribution: 5 },
  { type: "SINGLE_CHOICE", text: "Do you use MFA authentication?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"], required: true, order: 3, spiderCategory: "Cybersecurity", spiderAxisLabel: "MFA", spiderScoreContribution: 5 },
  { type: "SINGLE_CHOICE", text: "Are employees trained in cybersecurity awareness?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"], required: true, order: 4, spiderCategory: "Cybersecurity", spiderAxisLabel: "Training", spiderScoreContribution: 5 },
  { type: "SINGLE_CHOICE", text: "Are repetitive processes automated?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"], required: true, order: 5, spiderCategory: "Automation", spiderAxisLabel: "Repetitive", spiderScoreContribution: 5 },
  { type: "SINGLE_CHOICE", text: "Do you use workflow automation tools?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"], required: true, order: 6, spiderCategory: "Automation", spiderAxisLabel: "Tools", spiderScoreContribution: 5 },
  { type: "SINGLE_CHOICE", text: "Are employees trained in digital tools?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"], required: true, order: 7, spiderCategory: "Digital Skills", spiderAxisLabel: "Skills", spiderScoreContribution: 5 },
  { type: "SINGLE_CHOICE", text: "Do teams collaborate using modern platforms?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"], required: true, order: 8, spiderCategory: "Digital Skills", spiderAxisLabel: "Collaboration", spiderScoreContribution: 5 },
  { type: "SINGLE_CHOICE", text: "Is company data centralized?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"], required: true, order: 9, spiderCategory: "Data Management", spiderAxisLabel: "Centralization", spiderScoreContribution: 5 },
  { type: "SINGLE_CHOICE", text: "Do you use analytics dashboards?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"], required: true, order: 10, spiderCategory: "Data Management", spiderAxisLabel: "Analytics", spiderScoreContribution: 5 },
];

async function seed() {
  console.log("🌱 Starting seed...\n");

  // ── Romanian Questionnaire ─────────────────────────────────────────────────
  const existing1 = await prisma.questionnaire.findUnique({ where: { slug: "evaluare-maturitate-digitala" } });
  if (!existing1) {
    const q1 = await prisma.questionnaire.create({
      data: {
        slug: "evaluare-maturitate-digitala",
        title: "Evaluare Maturitate Digitală",
        description: "Află în doar 3 minute care este nivelul actual de digitalizare al companiei tale și primește recomandări personalizate.",
        status: "PUBLISHED",
        showSpiderChart: false,
      },
    });
    for (const q of romanianQuestions) {
      await prisma.question.create({
        data: { questionnaireId: q1.id, type: q.type, text: q.text, options: q.options ?? undefined, required: q.required, order: q.order },
      });
    }
    console.log("✅ Created: Evaluare Maturitate Digitală");
  } else {
    console.log("⏩ Already exists: Evaluare Maturitate Digitală");
  }

  // ── Digital Maturity Assessment (Spider Chart) ─────────────────────────────
  const existing2 = await prisma.questionnaire.findUnique({ where: { slug: "digital-maturity-assessment" } });
  if (!existing2) {
    const q2 = await prisma.questionnaire.create({
      data: {
        slug: "digital-maturity-assessment",
        title: "Digital Maturity Assessment",
        description: "Evaluate your organization's digital maturity level and see a visual spider chart breakdown.",
        status: "PUBLISHED",
        showSpiderChart: true,
      },
    });
    for (const q of digitalMaturityQuestions) {
      await prisma.question.create({
        data: {
          questionnaireId: q2.id,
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
    console.log("✅ Created: Digital Maturity Assessment");
  } else {
    console.log("⏩ Already exists: Digital Maturity Assessment");
  }

  // ── Summary ────────────────────────────────────────────────────────────────
  const all = await prisma.questionnaire.findMany({ select: { id: true, slug: true, title: true, status: true, showSpiderChart: true } });
  console.log("\n📋 All questionnaires in DB:");
  all.forEach((q) => console.log(`  - [${q.status}] ${q.title} (${q.slug}) | spiderChart: ${q.showSpiderChart}`));

  await prisma.$disconnect();
  console.log("\n✅ Seed complete.");
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
