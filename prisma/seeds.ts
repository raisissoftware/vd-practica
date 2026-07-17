// prisma/seeds.ts
import 'dotenv/config';
// ÎN LOC DE: import { prisma } from '../src/lib/prisma';
// SCRIE:
import { prisma } from "../src/lib/prisma";

async function main() {
  console.log("Se curăță datele vechi...");
  
  // Ordinea ștergerii este importantă (de la tabelul copil la cel părinte)
  await prisma.blogPost.deleteMany();
  await prisma.session.deleteMany();
  await prisma.quizResult.deleteMany();
  await prisma.question.deleteMany();
  await prisma.questionnaire.deleteMany();
  await prisma.user.deleteMany();
  await prisma.role.deleteMany();

  // ==========================================
  // CONFIGURARE ROLURI ȘI ADMINISTRATOR
  // ==========================================
  console.log("Se inițializează rolurile în sistem...");
  
  const adminRole = await prisma.role.create({
    data: { name: "ADMIN" }
  });

  const userRole = await prisma.role.create({
    data: { name: "USER" }
  });

  console.log("Se creează contul de Administrator...");
  await prisma.user.create({
    data: {
      email: "andie@vreaudigitalizare.eu",
      passwordHash: "seed-placeholder",
      roleId: adminRole.id,
      twoFactorEnabled: false
    }
  });

  // ==========================================
  // CONFIGURARE CHESTIONAR
  // ==========================================
  console.log("Se creează chestionarul...");
  const questionnaire = await prisma.questionnaire.create({
    data: {
      title: "Formular pt analiza",
      description: "Aplicație digitală de tip organizational self-assessment dedicată evaluării maturității funcției de Management al Resurselor Umane.",
      isActive: true,
    }
  });

  // ==========================================
  // CONFIGURARE ÎNTREBĂRI (Aici erau cele 5 erori)
  // ==========================================
  console.log("Se introduc întrebările oficiale...");
  await prisma.question.createMany({
    data: [
      {
        questionnaireId: questionnaire.id, // <--- CORECTAT: Aici trebuie să fie 'questionnaire.id'
        text: "Funcția de resurse umane este formal definită în structura organizației. (HRG1)",
        type: "SINGLE_CHOICE",
        options: ["Nu există responsabil clar (Scor 1)", "Activități gestionate ad-hoc (Scor 2)", "Responsabil dar rol neclar (Scor 3)", "Departament HR clar (Scor 4)", "Rol strategic (Scor 5)"]
      },
      {
        questionnaireId: questionnaire.id,
        text: "Responsabilul HR are pregătire relevantă în managementul resurselor umane. (HRG2)",
        type: "SINGLE_CHOICE",
        options: ["Fără pregătire (Scor 1)", "Informal (Scor 2)", "Cursuri (Scor 3)", "Formare relevantă (Scor 4)", "Certificări avansate (Scor 5)"]
      },
      {
        questionnaireId: questionnaire.id,
        text: "Top management implică funcția HR în decizii. (HRG3)",
        type: "SINGLE_CHOICE",
        options: ["Nu este consultat (Scor 1)", "Administrativ (Scor 2)", "Uneori (Scor 3)", "Regulat (Scor 4)", "Partener strategic (Scor 5)"]
      },
      {
        questionnaireId: questionnaire.id,
        text: "Necesarul de personal este estimat anticipat. (WFP1)",
        type: "SINGLE_CHOICE",
        options: ["Doar urgențe (Scor 1)", "Ocazional (Scor 2)", "Zone specifice (Scor 3)", "Sistematic anual (Scor 4)", "Forecast periodic (Scor 5)"]
      },
      {
        questionnaireId: questionnaire.id,
        text: "Organizația are fișe de post actualizate. (REC1)",
        type: "SINGLE_CHOICE",
        options: ["Nu există (Scor 1)", "Depășite (Scor 2)", "Majoritatea (Scor 3)", "Actualizate periodic (Scor 4)", "Integrated (Scor 5)"]
      }
    ]
  });

  // ==========================================
  // CONFIGURARE BLOG
  // ==========================================
  await prisma.blogPost.createMany({
    data: [
      {
        title: "Ghidul Complet de Digitalizare a Afacerilor în 2026",
        slug: "ghid-digitalizare-afaceri-2026",
        content: "Conținutul articolului aici...",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=500",
        tags: "Digitalizare, Business"
      },
      {
        title: "Importanța securității datelor",
        slug: "importanta-securitatii-datelor",
        content: "Conținutul articolului aici...",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=500",
        tags: "Securitate, Cloud"
      }
    ]
  });

  console.log("Gata! Baza de date a fost populată cu succes.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });