/**
 * Seeds realistic demo analytics for published questionnaires so the funnel
 * dashboard and leads list look populated for a demo.
 *
 * Idempotent-ish: it tags demo leads with a marker source and demo events, and
 * clears previously-seeded demo data before re-seeding.
 * Run with: node scripts/seed-analytics.mjs
 */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const FIRST = ["Andrei", "Maria", "Ioana", "Vlad", "Elena", "George", "Ana", "Mihai", "Raluca", "Cristian", "Diana", "Radu", "Alina", "Bogdan", "Simona", "Paul", "Carmen", "Ștefan", "Laura", "Victor"];
const LAST = ["Popescu", "Ionescu", "Dumitru", "Stan", "Munteanu", "Gheorghe", "Marin", "Popa", "Constantin", "Barbu", "Radu", "Toma", "Nistor", "Florea", "Voicu"];
const COMPANIES = ["TechnoSoft", "GreenLog", "AgroPlus", "MediCare", "BuildPro", "RetailX", "FastMove", "CloudNine", "DataForge", "Innovex"];

function rand(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function randInt(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
function sessionId() { return "demo_" + Math.random().toString(36).slice(2, 12); }
function daysAgo(d) { const t = new Date(); t.setDate(t.getDate() - d); t.setHours(randInt(8, 20), randInt(0, 59)); return t; }

async function seedForQuestionnaire(q) {
  const questions = q.questions;
  if (questions.length === 0) return { starts: 0, completes: 0 };

  const starts = randInt(38, 62);
  let completes = 0;
  const events = [];
  const leads = [];

  for (let s = 0; s < starts; s++) {
    const sid = sessionId();
    const when = daysAgo(randInt(0, 29));
    // 62% complete; otherwise drop somewhere (weighted toward the middle/late).
    const completesThis = Math.random() < 0.62;
    let lastIndex;
    if (completesThis) {
      lastIndex = questions.length - 1;
    } else {
      // drop index: skew so more people get past the first questions
      const r = Math.pow(Math.random(), 0.7);
      lastIndex = Math.max(0, Math.min(questions.length - 2, Math.floor(r * (questions.length - 1))));
    }

    for (let i = 0; i <= lastIndex; i++) {
      events.push({
        eventType: "QUESTION_SHOWN",
        questionnaireId: q.id,
        questionId: questions[i].id,
        sessionId: sid,
        createdAt: new Date(when.getTime() + i * 15000),
      });
    }

    if (completesThis) {
      completes++;
      const first = rand(FIRST);
      const last = rand(LAST);
      leads.push({
        name: `${first} ${last}`,
        email: `${first.toLowerCase()}.${last.toLowerCase()}${randInt(1, 99)}@${rand(COMPANIES).toLowerCase()}.ro`,
        phone: `07${randInt(10, 99)} ${randInt(100, 999)} ${randInt(100, 999)}`,
        source: q.slug,
        questionnaireId: q.id,
        createdAt: new Date(when.getTime() + questions.length * 15000),
      });
    } else {
      events.push({
        eventType: "QUESTIONNAIRE_ABANDONED",
        questionnaireId: q.id,
        questionId: questions[lastIndex].id,
        sessionId: sid,
        metadata: { completedPercent: Math.round((lastIndex / questions.length) * 100), demo: true },
        createdAt: new Date(when.getTime() + lastIndex * 15000 + 8000),
      });
    }
  }

  await prisma.questionnaireAnalyticsEvent.createMany({ data: events });
  if (leads.length) await prisma.lead.createMany({ data: leads });
  return { starts, completes };
}

async function main() {
  console.log("📊 Seeding demo analytics...\n");

  // Clear previous demo data (demo events + demo leads) to stay idempotent.
  const delEvents = await prisma.questionnaireAnalyticsEvent.deleteMany({ where: { sessionId: { startsWith: "demo_" } } });
  const delLeads = await prisma.lead.deleteMany({ where: { email: { contains: "@" }, source: { in: ["evaluare-digitala-360", "pregatit-pentru-automatizare", "digital-maturity-assessment", "evaluare-maturitate-digitala"] }, phone: { startsWith: "07" } } });
  console.log(`🧹 Cleared ${delEvents.count} demo events, ${delLeads.count} demo leads.\n`);

  const published = await prisma.questionnaire.findMany({
    where: { status: "PUBLISHED" },
    include: { questions: { orderBy: { order: "asc" } } },
    orderBy: { createdAt: "asc" },
  });

  for (const q of published) {
    const { starts, completes } = await seedForQuestionnaire(q);
    console.log(`✅ ${q.title}: ${starts} porniri, ${completes} completări`);
  }

  await prisma.$disconnect();
  console.log("\n✅ Demo analytics seeded.");
}

main().catch(async (err) => {
  console.error("❌ Failed:", err);
  await prisma.$disconnect();
  process.exit(1);
});
