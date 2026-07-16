/**
 * Generates a professional Word (.docx) documentation of the VreauDigitalizare
 * platform, embedding the captured screenshots.
 * Run with: node scripts/generate-doc.mjs
 */
import fs from "fs";
import path from "path";
import {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  ImageRun, PageBreak, BorderStyle, Header, Footer, PageNumber, TableOfContents,
} from "docx";

const ROOT = process.cwd();
const SHOTS = path.join(ROOT, "docs", "screenshots");
const OUT = path.join(ROOT, "docs", "Documentatie-VreauDigitalizare.docx");

const VIOLET = "7C3AED";
const FUCHSIA = "C026D3";
const INK = "1E1B2E";
const GRAY = "6B7280";

function pngSize(file) {
  const buf = fs.readFileSync(file);
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

// ── Building blocks ──────────────────────────────────────────────────────────
const H1 = (text) =>
  new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 320, after: 160 },
    children: [new TextRun({ text, bold: true, color: VIOLET, size: 32, font: "Calibri" })],
  });

const H2 = (text) =>
  new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 100 },
    children: [new TextRun({ text, bold: true, color: INK, size: 26, font: "Calibri" })],
  });

const P = (text, opts = {}) =>
  new Paragraph({
    spacing: { after: 140, line: 276 },
    alignment: AlignmentType.JUSTIFIED,
    children: [new TextRun({ text, size: 22, color: opts.color || "2B2B2B", font: "Calibri", ...opts })],
  });

const BULLET = (label, text) =>
  new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 90, line: 270 },
    children: [
      ...(label ? [new TextRun({ text: label + ": ", bold: true, size: 22, color: INK, font: "Calibri" })] : []),
      new TextRun({ text, size: 22, color: "2B2B2B", font: "Calibri" }),
    ],
  });

function figure(fileName, caption, maxW = 600, maxH = 760) {
  const file = path.join(SHOTS, fileName);
  if (!fs.existsSync(file)) return [];
  const { width, height } = pngSize(file);
  const scale = Math.min(maxW / width, maxH / height, 1);
  const w = Math.round(width * scale);
  const h = Math.round(height * scale);
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 120, after: 40 },
      border: {
        top: { style: BorderStyle.SINGLE, size: 4, color: "E5E7EB" },
        bottom: { style: BorderStyle.SINGLE, size: 4, color: "E5E7EB" },
        left: { style: BorderStyle.SINGLE, size: 4, color: "E5E7EB" },
        right: { style: BorderStyle.SINGLE, size: 4, color: "E5E7EB" },
      },
      children: [new ImageRun({ type: "png", data: fs.readFileSync(file), transformation: { width: w, height: h } })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 220 },
      children: [new TextRun({ text: caption, italics: true, size: 18, color: GRAY, font: "Calibri" })],
    }),
  ];
}

const spacer = () => new Paragraph({ spacing: { after: 120 }, children: [] });
const pageBreak = () => new Paragraph({ children: [new PageBreak()] });

// ── Document ─────────────────────────────────────────────────────────────────
const children = [];

// Cover
children.push(
  new Paragraph({ spacing: { before: 1600, after: 0 }, alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: "VREAU", bold: true, size: 72, color: INK, font: "Calibri" }),
               new TextRun({ text: "DIGITALIZARE", bold: true, size: 72, color: VIOLET, font: "Calibri" })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 240 },
    children: [new TextRun({ text: "Platformă SaaS pentru digitalizarea IMM-urilor", size: 30, color: FUCHSIA, font: "Calibri", bold: true })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 },
    children: [new TextRun({ text: "Documentație tehnică și funcțională", size: 26, color: GRAY, font: "Calibri" })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 1600 },
    children: [new TextRun({ text: "vreaudigitalizare.eu", size: 22, color: VIOLET, font: "Calibri", bold: true })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 40 },
    children: [new TextRun({ text: "Iulie 2026", size: 20, color: GRAY, font: "Calibri" })] }),
  pageBreak(),
);

// Cuprins
children.push(
  new Paragraph({ spacing: { after: 160 }, children: [new TextRun({ text: "Cuprins", bold: true, color: VIOLET, size: 32, font: "Calibri" })] }),
  new TableOfContents("Cuprins", { hyperlink: true, headingStyleRange: "1-2" }),
  pageBreak(),
);

// 1. Prezentare generală
children.push(
  H1("1. Prezentare generală"),
  P("VreauDigitalizare este o platformă SaaS full-stack concepută pentru a ajuta întreprinderile mici și mijlocii (IMM-uri) din România să își accelereze transformarea digitală. Platforma combină un website public optimizat pentru generarea de clienți potențiali, un sistem interactiv de chestionare care evaluează nivelul de maturitate digitală al unei companii și un panou de administrare complet pentru gestionarea conținutului, a programărilor și a datelor colectate."),
  P("Scopul central al platformei este acela de a transforma un vizitator anonim într-un client potențial calificat: acesta completează un chestionar de câteva minute, primește instant un raport vizual personalizat despre situația sa digitală și recomandări concrete, iar echipa VreauDigitalizare primește un lead cu context complet, gata de contactat."),
  ...figure("01-home-hero.png", "Figura 1 — Pagina principală: mesaj clar, meniu de explorare și indicatori de încredere."),
  H2("Obiectivele platformei"),
  BULLET("Generare de lead-uri", "atragerea și calificarea companiilor interesate de servicii de digitalizare."),
  BULLET("Evaluarea maturității digitale", "prin chestionare dinamice cu scoring automat și reprezentare vizuală radar."),
  BULLET("Recomandări personalizate", "sugestii concrete de îmbunătățire, generate pe baza răspunsurilor."),
  BULLET("Administrare centralizată", "gestionarea chestionarelor, articolelor de blog, programărilor și lead-urilor dintr-un singur panou."),
  pageBreak(),
);

// 2. La ce ajută
children.push(
  H1("2. La ce ajută — Beneficii"),
  P("Platforma răspunde unei probleme reale a pieței: majoritatea IMM-urilor știu că trebuie să se digitalizeze, dar nu știu de unde să înceapă și nu au un mod obiectiv de a-și evalua situația actuală. VreauDigitalizare oferă exact acest punct de plecare, într-un limbaj accesibil, fără jargon tehnic."),
  H2("Pentru companiile client"),
  BULLET("Autoevaluare rapidă", "în aproximativ 5 minute, o companie află unde se situează digital, pe cinci dimensiuni cheie."),
  BULLET("Raport vizual", "un grafic radar și o defalcare pe categorii arată clar punctele forte și zonele de îmbunătățit."),
  BULLET("Recomandări acționabile", "pași concreți, prioritizați în funcție de scorurile obținute."),
  BULLET("Acces gratuit", "evaluarea nu presupune niciun cost și nu necesită cunoștințe tehnice."),
  H2("Pentru echipa VreauDigitalizare"),
  BULLET("Lead-uri calificate", "fiecare chestionar completat aduce un contact cu profil digital cunoscut."),
  BULLET("Prioritizarea vânzărilor", "scorurile și răspunsurile ajută echipa să adapteze oferta pentru fiecare client."),
  BULLET("Analiză de comportament", "dashboard-ul de tip funnel arată câți vizitatori încep, cât de departe ajung și unde renunță."),
  spacer(),
);

// 3. Tehnologii
children.push(
  H1("3. Tehnologii utilizate"),
  P("Platforma este construită pe un stack modern, orientat spre performanță, scalabilitate și experiență de dezvoltare rapidă."),
  BULLET("Frontend", "Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS și componente shadcn/ui."),
  BULLET("Animații & interacțiuni", "Framer Motion pentru tranziții și micro-interacțiuni, grafice cu Recharts."),
  BULLET("Backend", "Next.js API Routes (server-side), cu logică de scoring și validare."),
  BULLET("Bază de date", "PostgreSQL, accesat prin ORM-ul Prisma."),
  BULLET("Autentificare", "NextAuth.js (Auth.js) cu sesiuni JWT și control de acces pe roluri (RBAC)."),
  BULLET("Inteligență artificială", "integrare Google Gemini (prin AI SDK) pentru generarea recomandărilor."),
  BULLET("Email & conținut", "Resend pentru notificări, editor WYSIWYG (Tiptap) pentru blog, Contentlayer pentru documentație."),
  BULLET("Infrastructură", "containerizare cu Docker, monitorizare cu Sentry, analytics cu Vercel Analytics."),
  pageBreak(),
);

// 4. Functionalitati
children.push(
  H1("4. Funcționalități principale"),

  H2("4.1 Website public"),
  P("Website-ul public prezintă serviciile companiei printr-o pagină principală modernă, cu un mesaj clar („Digitalizăm afacerea ta”), indicatori de încredere (număr de companii, grad de satisfacție, creștere a eficienței) și un flux vizual al procesului de lucru: Evaluare, Strategie, Implementare. Navigarea este poziționată elegant lângă titlu, iar întreaga interfață este disponibilă în temă luminoasă și întunecată."),
  ...figure("04-services.png", "Figura 2 — Pagina de servicii, cu prezentarea ofertei de digitalizare.", 560, 720),

  H2("4.2 Chestionare de maturitate digitală"),
  P("Inima platformei o reprezintă chestionarele. Utilizatorul alege un chestionar din listă, apoi parcurge întrebările una câte una, într-o interfață curată, cu bară de progres și validări. Sistemul suportă mai multe tipuri de întrebări (alegere unică, alegere multiplă, evaluare pe scară, text) și logică condițională (întrebări care apar în funcție de răspunsurile anterioare)."),
  ...figure("03-chestionare-list.png", "Figura 3 — Lista de chestionare disponibile.", 560, 700),
  ...figure("05-questionnaire-start.png", "Figura 4 — Ecranul de start al unui chestionar."),
  ...figure("06-questionnaire-question.png", "Figura 5 — O întrebare cu opțiuni, în timpul completării."),

  H2("4.3 Raport vizual și scoring (grafic radar)"),
  P("La finalul chestionarului, după introducerea datelor de contact, platforma calculează automat un scor de maturitate digitală și îl prezintă într-un raport vizual bogat. Scorul general este afișat sub forma unui inel animat, alături de nivelul atins (Începător, În Dezvoltare, Avansat sau Expert). Un grafic radar arată performanța pe cele cinci dimensiuni evaluate: Infrastructură, Securitate, Automatizare, Competențe Digitale și Date & Analiză. Fiecare categorie este detaliată printr-o bară de progres, iar platforma evidențiază automat punctul forte și zona care necesită atenție."),
  ...figure("08-spider-result.png", "Figura 6 — Raportul final: scor, grafic radar, detaliere pe categorii și recomandări.", 460, 780),

  H2("4.4 Recomandări personalizate (asistate de AI)"),
  P("Pe baza scorurilor, platforma generează recomandări concrete de îmbunătățire. Sistemul are două moduri de funcționare: un motor local inteligent, care produce recomandări în funcție de cele mai slabe categorii (fără costuri și fără configurare), și un mod avansat, care folosește modelul Google Gemini pentru a genera recomandări complet personalizate pe baza răspunsurilor efective. Când modul AI este activ, recomandările sunt marcate cu o etichetă „Generat de AI”."),

  H2("4.5 Panou de administrare"),
  P("Panoul de administrare este o zonă securizată, accesibilă doar utilizatorilor cu rol de administrator. Include un dashboard cu indicatori cheie, un constructor de chestionare de tip drag-and-drop, gestionarea articolelor de blog, a lead-urilor și a programărilor, precum și un dashboard de analiză de tip funnel care arată rata de completare și punctele de abandon pentru fiecare chestionar. Autentificarea se face printr-o pagină de login dedicată."),
  ...figure("09-login.png", "Figura 7 — Pagina de autentificare pentru administratori."),
  pageBreak(),
);

// 5. Cum functioneaza
children.push(
  H1("5. Cum funcționează"),
  H2("Fluxul utilizatorului (client)"),
  BULLET("Pasul 1", "vizitatorul ajunge pe pagina principală și alege să înceapă o evaluare gratuită."),
  BULLET("Pasul 2", "selectează un chestionar și răspunde la întrebări, cu feedback vizual la fiecare pas."),
  BULLET("Pasul 3", "introduce datele de contact pentru a genera raportul."),
  BULLET("Pasul 4", "primește instant scorul, graficul radar și recomandările personalizate, cu opțiunea de a programa o consultație."),
  H2("Fluxul administratorului"),
  BULLET("Autentificare", "administratorul se conectează în panoul securizat."),
  BULLET("Gestionare conținut", "creează sau editează chestionare, articole de blog și pagini."),
  BULLET("Monitorizare", "urmărește lead-urile primite și analizează funnel-ul de completare al chestionarelor."),
  BULLET("Acțiune", "contactează lead-urile calificate, folosind contextul oferit de răspunsuri."),
  H2("Motorul de scoring"),
  P("Pentru chestionarele cu grafic radar, fiecare întrebare este asociată unei dimensiuni (categorie) și unei valori. Răspunsurile sunt convertite pe o scală de la 1 la 5, mediate pe categorie și normalizate la un procent. Media tuturor categoriilor determină scorul general și nivelul de maturitate, iar categoriile sub un anumit prag generează automat recomandări de îmbunătățire."),
  pageBreak(),
);

// 6. Arhitectura
children.push(
  H1("6. Arhitectură pe scurt"),
  P("Aplicația urmează arhitectura Next.js App Router, cu o separare clară între zonele publice (marketing), zona de autentificare, panoul protejat de administrare și rutele API. Datele sunt persistate în PostgreSQL prin Prisma, iar modelele principale includ: Chestionare, Întrebări, Grupuri de reguli condiționale, Lead-uri, Răspunsuri, Evenimente de analiză, Utilizatori, Articole și Programări."),
  BULLET("Zona publică", "pagina principală, servicii, chestionare, blog, contact."),
  BULLET("Zona protejată", "dashboard, chestionare, conținut, lead-uri, analiză, funnel, setări."),
  BULLET("API", "rute pentru trimiterea răspunsurilor, calculul scorului, gestionarea regulilor și logarea evenimentelor de analiză."),
  BULLET("Securitate", "sesiuni JWT, control pe roluri, validare cu Zod, hashing de parole, protecție împotriva completărilor duplicate."),
  spacer(),
);

// 7. Roadmap
children.push(
  H1("7. Dezvoltări viitoare"),
  P("Platforma este proiectată pentru a evolua. Următoarele funcționalități sunt planificate pentru a crește valoarea atât pentru clienți, cât și pentru echipă:"),
  BULLET("Recomandări AI extinse", "activarea completă a generării cu Google Gemini și rafinarea prompturilor pentru sugestii și mai relevante."),
  BULLET("Raport PDF descărcabil", "exportul raportului de maturitate într-un document PDF elegant, cu branding."),
  BULLET("Trimiterea raportului pe email", "livrarea automată a rezultatelor către adresa furnizată de utilizator."),
  BULLET("Imagine de distribuire (OG)", "generarea unei imagini personalizate cu scorul, pentru partajare pe LinkedIn și Facebook."),
  BULLET("Benchmark pe industrie", "compararea scorului obținut cu media companiilor din același domeniu."),
  BULLET("Generator de chestionare cu AI", "crearea automată a întrebărilor pornind de la un simplu subiect."),
  BULLET("Suport multilingv", "interfață și chestionare disponibile în română și engleză."),
  BULLET("Rafinarea vizuală", "continuarea tratamentului grafic modern pe toate secțiunile și mai multe animații la scroll."),
  spacer(),
  H1("Concluzie"),
  P("VreauDigitalizare îmbină un design modern și îndrăzneț cu funcționalități concrete de business: evaluează obiectiv maturitatea digitală a unei companii, oferă recomandări personalizate și transformă vizitatorii în clienți potențiali calificați. Fundația tehnică solidă — Next.js, PostgreSQL, Prisma și integrare AI — permite dezvoltarea rapidă a noilor funcționalități, poziționând platforma ca un instrument valoros în procesul de transformare digitală a IMM-urilor din România."),
);

const doc = new Document({
  creator: "VreauDigitalizare",
  title: "Documentație VreauDigitalizare",
  description: "Documentație tehnică și funcțională a platformei VreauDigitalizare",
  styles: {
    default: { document: { run: { font: "Calibri", size: 22 } } },
  },
  sections: [
    {
      properties: { page: { margin: { top: 1000, bottom: 1000, left: 1100, right: 1100 } } },
      headers: {
        default: new Header({
          children: [new Paragraph({ alignment: AlignmentType.RIGHT,
            children: [new TextRun({ text: "VreauDigitalizare — Documentație", size: 16, color: "9CA3AF", font: "Calibri" })] })],
        }),
      },
      footers: {
        default: new Footer({
          children: [new Paragraph({ alignment: AlignmentType.CENTER,
            children: [new TextRun({ text: "Pagina ", size: 16, color: "9CA3AF", font: "Calibri" }),
                       new TextRun({ children: [PageNumber.CURRENT], size: 16, color: "9CA3AF", font: "Calibri" })] })],
        }),
      },
      children,
    },
  ],
});

const buffer = await Packer.toBuffer(doc);
fs.writeFileSync(OUT, buffer);
console.log(`✅ Document generat: ${OUT}`);
console.log(`   Mărime: ${(buffer.length / 1024).toFixed(0)} KB`);
