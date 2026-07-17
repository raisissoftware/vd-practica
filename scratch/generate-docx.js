const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  AlignmentType,
  ShadingType,
  PageBreak,
  PageOrientation,
  Header,
  Footer,
  NumberFormat,
  LevelFormat,
  convertInchesToTwip,
} = require("docx");
const fs = require("fs");
const path = require("path");

// ── Color palette ────────────────────────────────────────────────────────────
const COLORS = {
  cappuccino: "705335",
  green: "7FA34A",
  cream: "FAF6EE",
  charcoal: "3B352F",
  muted: "6C665F",
  border: "F1E8DA",
  lightGreen: "EEF5E4",
  white: "FFFFFF",
  heading1: "3B352F",
  heading2: "705335",
  heading3: "7FA34A",
};

// ── Helper functions ─────────────────────────────────────────────────────────

function heading1(text) {
  return new Paragraph({
    text,
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 400, after: 200 },
    run: {
      color: COLORS.heading1,
    },
  });
}

function heading2(text) {
  return new Paragraph({
    children: [
      new TextRun({
        text,
        bold: true,
        size: 28,
        color: COLORS.heading2,
      }),
    ],
    spacing: { before: 360, after: 160 },
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 6, color: COLORS.border },
    },
  });
}

function heading3(text) {
  return new Paragraph({
    children: [
      new TextRun({
        text,
        bold: true,
        size: 24,
        color: COLORS.heading3,
      }),
    ],
    spacing: { before: 280, after: 100 },
  });
}

function para(text, opts = {}) {
  return new Paragraph({
    children: [
      new TextRun({
        text,
        size: 22,
        color: COLORS.charcoal,
        ...opts,
      }),
    ],
    spacing: { before: 80, after: 80 },
  });
}

function bullet(text, bold = false) {
  return new Paragraph({
    children: [
      new TextRun({
        text,
        size: 22,
        color: COLORS.charcoal,
        bold,
      }),
    ],
    bullet: { level: 0 },
    spacing: { before: 60, after: 60 },
  });
}

function subBullet(text) {
  return new Paragraph({
    children: [
      new TextRun({ text, size: 20, color: COLORS.muted }),
    ],
    bullet: { level: 1 },
    spacing: { before: 40, after: 40 },
  });
}

function codeBlock(text) {
  return new Paragraph({
    children: [
      new TextRun({
        text,
        font: "Courier New",
        size: 18,
        color: "705335",
      }),
    ],
    shading: { type: ShadingType.SOLID, color: "FDF8F0", fill: "FDF8F0" },
    border: {
      top: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
      left: { style: BorderStyle.SINGLE, size: 12, color: COLORS.green },
      right: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
    },
    spacing: { before: 100, after: 100 },
    indent: { left: 200 },
  });
}

function makeTable(headers, rows) {
  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map(
      (h) =>
        new TableCell({
          children: [
            new Paragraph({
              children: [
                new TextRun({ text: h, bold: true, size: 20, color: COLORS.white }),
              ],
              alignment: AlignmentType.CENTER,
            }),
          ],
          shading: { type: ShadingType.SOLID, fill: COLORS.cappuccino, color: COLORS.cappuccino },
          margins: { top: 80, bottom: 80, left: 120, right: 120 },
        })
    ),
  });

  const dataRows = rows.map(
    (row, ri) =>
      new TableRow({
        children: row.map(
          (cell) =>
            new TableCell({
              children: [
                new Paragraph({
                  children: [new TextRun({ text: cell, size: 20, color: COLORS.charcoal })],
                }),
              ],
              shading: {
                type: ShadingType.SOLID,
                fill: ri % 2 === 0 ? COLORS.white : "FAF6EE",
                color: ri % 2 === 0 ? COLORS.white : "FAF6EE",
              },
              margins: { top: 60, bottom: 60, left: 120, right: 120 },
            })
        ),
      })
  );

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [headerRow, ...dataRows],
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
      left: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
      right: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
      insideH: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
      insideV: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
    },
  });
}

function spacer() {
  return new Paragraph({ text: "", spacing: { before: 100, after: 100 } });
}

function titlePage() {
  return [
    new Paragraph({
      children: [new TextRun({ text: "", size: 22 })],
      spacing: { before: 1200 },
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: "DOCUMENTAȚIE DE PRACTICĂ",
          bold: true,
          size: 56,
          color: COLORS.cappuccino,
        }),
      ],
      alignment: AlignmentType.CENTER,
      spacing: { before: 200, after: 200 },
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: "Proiect: VreauDigitalizare",
          bold: true,
          size: 36,
          color: COLORS.charcoal,
        }),
      ],
      alignment: AlignmentType.CENTER,
      spacing: { before: 100, after: 100 },
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: "Platformă Web Full-Stack de Digitalizare",
          size: 28,
          color: COLORS.muted,
          italics: true,
        }),
      ],
      alignment: AlignmentType.CENTER,
      spacing: { before: 60, after: 400 },
    }),
    new Paragraph({
      border: {
        bottom: { style: BorderStyle.SINGLE, size: 12, color: COLORS.cappuccino },
      },
      spacing: { before: 200, after: 400 },
    }),
    new Paragraph({
      children: [new TextRun({ text: "Autor:", bold: true, size: 24, color: COLORS.charcoal })],
      alignment: AlignmentType.CENTER,
      spacing: { before: 80 },
    }),
    new Paragraph({
      children: [new TextRun({ text: "Cioban Emanuel", size: 28, bold: true, color: COLORS.cappuccino })],
      alignment: AlignmentType.CENTER,
      spacing: { after: 160 },
    }),
    new Paragraph({
      children: [new TextRun({ text: "Instituție:", bold: true, size: 22, color: COLORS.charcoal })],
      alignment: AlignmentType.CENTER,
    }),
    new Paragraph({
      children: [new TextRun({ text: 'Universitatea "Ștefan cel Mare" Suceava', size: 24, color: COLORS.muted })],
      alignment: AlignmentType.CENTER,
      spacing: { after: 120 },
    }),
    new Paragraph({
      children: [new TextRun({ text: "Perioadă:", bold: true, size: 22, color: COLORS.charcoal })],
      alignment: AlignmentType.CENTER,
    }),
    new Paragraph({
      children: [new TextRun({ text: "Mai – Iulie 2026", size: 24, color: COLORS.muted })],
      alignment: AlignmentType.CENTER,
      spacing: { after: 120 },
    }),
    new Paragraph({
      children: [new TextRun({ text: "An universitar: 2025–2026", size: 22, color: COLORS.muted, italics: true })],
      alignment: AlignmentType.CENTER,
      spacing: { before: 400 },
    }),
    new Paragraph({ children: [new PageBreak()] }),
  ];
}

// ── Document sections ────────────────────────────────────────────────────────

function buildDoc() {
  const children = [
    // ── Title page
    ...titlePage(),

    // ── 1. Introducere
    heading1("1. Introducere"),
    para(
      "Pe parcursul perioadei de practică am lucrat la dezvoltarea și îmbunătățirea platformei web " +
      "VreauDigitalizare — o aplicație de digitalizare a companiilor din România, construită cu " +
      "tehnologii moderne de tip Full-Stack."
    ),
    para(
      "Proiectul este un SaaS (Software as a Service) care permite companiilor să completeze chestionare " +
      "de evaluare a nivelului lor de digitalizare, să primească rapoarte AI personalizate și să programeze consultații."
    ),
    para(
      "Documentul de față prezintă tehnologiile utilizate, conceptele asimilate și modificările concrete " +
      "pe care le-am adus aplicației."
    ),
    spacer(),

    // ── 2. Tehnologii
    heading1("2. Tehnologii și Instrumente Utilizate"),

    heading2("2.1 Framework-ul Principal — Next.js 14"),
    para(
      "Next.js este un framework pentru React care permite construirea de aplicații web moderne. " +
      "Am lucrat cu următoarele concepte:"
    ),
    bullet("App Router — sistem de rutare bazat pe dosare", true),
    subBullet("Fiecare folder din /app devine o pagină/rută web"),
    subBullet("Exemplu: /app/admin/settings/team → pagina de echipă din admin"),
    bullet("Server Components — componente care rulează pe server, fără JavaScript în browser", true),
    subBullet("Avantaj: pagini mai rapide și mai sigure"),
    bullet("Client Components — componente cu 'use client' care rulează în browser", true),
    subBullet("Permit interactivitate: click-uri, formulare, animații"),
    bullet("API Routes — endpoint-uri REST API create direct în /app/api/", true),
    subBullet("Elimină necesitatea unui server separat (backend)"),
    spacer(),

    heading2("2.2 Baza de Date — PostgreSQL + Prisma ORM"),
    para("PostgreSQL este o bază de date relațională open-source, iar Prisma este un ORM (Object-Relational Mapper) care permite scrierea interogărilor în TypeScript în loc de SQL brut."),
    codeBlock("const user = await prisma.user.findFirst({"),
    codeBlock("  where: { role: 'ADMIN', status: 'ACTIVE' }"),
    codeBlock("});"),
    spacer(),
    para("Modelele de date create în schema Prisma (schema.prisma):"),
    spacer(),
    makeTable(
      ["Model", "Descriere"],
      [
        ["User", "Utilizatori cu roluri (ADMIN, EDITOR, VIEWER)"],
        ["Questionnaire", "Chestionare de evaluare digitalizare"],
        ["Question", "Întrebările unui chestionar"],
        ["Lead", "Companii care au completat un chestionar"],
        ["ResponseAnswer", "Răspunsurile date de fiecare companie"],
        ["Post", "Articole de blog"],
        ["Appointment", "Programări consultanță"],
        ["Availability", "Orarul de lucru al adminului"],
        ["SecurityLog", "Jurnalul evenimentelor de securitate"],
        ["NewsletterSubscriber", "Abonați newsletter"],
      ]
    ),
    spacer(),

    heading2("2.3 Autentificare — NextAuth v5"),
    para("NextAuth (Auth.js) este biblioteca utilizată pentru autentificarea utilizatorilor. Am învățat:"),
    bullet("Cum funcționează sesiunile (JWT Tokens vs. Database Sessions)"),
    bullet("Roluri de utilizator: ADMIN, EDITOR, VIEWER"),
    bullet("Protejarea rutelor prin middleware — fișierul middleware.ts verifică dacă utilizatorul este autentificat"),
    bullet("Two-Factor Authentication (2FA) — strat suplimentar de securitate"),
    spacer(),

    heading2("2.4 Stilizare — Tailwind CSS"),
    para("Tailwind CSS este un framework CSS utilitar unde stilurile se aplică direct în cod HTML prin clase. Exemplu:"),
    codeBlock('<button className="bg-[#705335] text-white px-4 py-2 font-bold">'),
    codeBlock("  Salvează"),
    codeBlock("</button>"),
    spacer(),
    para("Pe parcursul proiectului am lucrat intensiv cu:"),
    bullet("Sistemul de culori custom (culori hexadecimale personalizate)"),
    bullet("Clase responsive: md:flex, sm:grid-cols-4"),
    bullet("Clase de stare: hover:, focus:, disabled:"),
    bullet("Animații și tranziții: transition-all, duration-200"),
    spacer(),

    heading2("2.5 Componente UI — Radix UI + shadcn/ui"),
    para("Radix UI furnizează componente accesibile (ARIA-compliant). Componente utilizate:"),
    bullet("Dialog — pentru modals (ex: confirmarea ștergerii unui utilizator)"),
    bullet("Toast/Sonner — pentru notificări de succes/eroare"),
    bullet("Select, Switch, Checkbox — formulare interactive"),
    bullet("Tabs — navigare între secțiuni fără reîncărcarea paginii"),
    spacer(),

    heading2("2.6 Grafice și Vizualizări — Recharts"),
    para("Recharts este biblioteca utilizată pentru grafice în panoul de Analytics:"),
    bullet("AreaChart — evoluția lead-urilor în timp"),
    bullet("BarChart — distribuția pe zile ale săptămânii"),
    bullet("Tooltip-uri personalizate cu stilul proiectului"),
    spacer(),

    heading2("2.7 Integrare AI — Google Gemini (AI SDK)"),
    para("Platforma integrează inteligența artificială prin @ai-sdk/google pentru:"),
    bullet("Generare automată de chestionare cu AI"),
    bullet("Rapoarte de evaluare a nivelului de digitalizare"),
    bullet("Pregătire automată pentru ședințe (AI Preparation)"),
    spacer(),

    heading2("2.8 Editor Rich Text — TipTap"),
    para("TipTap este utilizat ca editor WYSIWYG pentru crearea articolelor de blog din panoul de administrare. Funcționalități: Bold, Italic, Headings, Liste, Imagini, Videoclipuri YouTube."),
    spacer(),

    heading2("2.9 Email-uri și Plăți"),
    bullet("Resend + React Email — trimiterea email-urilor tranzacționale (confirmare cont, notificări)", true),
    bullet("Stripe — procesarea plăților abonamentelor SaaS", true),
    spacer(),

    new Paragraph({ children: [new PageBreak()] }),

    // ── 3. Arhitectura
    heading1("3. Arhitectura Aplicației"),

    heading2("3.1 Structura de Foldere"),
    codeBlock("vd-practica-2/"),
    codeBlock("├── app/                    # Rutele Next.js (pagini + API)"),
    codeBlock("├── components/             # Componente React reutilizabile"),
    codeBlock("│   ├── admin/              # Componente specifice panoului admin"),
    codeBlock("│   ├── dashboard/          # Componente dashboard utilizator"),
    codeBlock("│   ├── sections/           # Secțiuni pagini marketing"),
    codeBlock("│   └── ui/                 # Componente UI generice"),
    codeBlock("├── lib/                    # Funcții utilitare"),
    codeBlock("├── prisma/                 # Schema bazei de date"),
    codeBlock("├── styles/                 # CSS global"),
    codeBlock("├── types/                  # Tipuri TypeScript"),
    codeBlock("└── public/                 # Fișiere statice (imagini, fonturi)"),
    spacer(),

    heading2("3.2 Fluxul de Date"),
    para("Cum circulă datele prin aplicație:"),
    bullet("Browser (Client) trimite un request fetch() la server"),
    bullet("API Route (/app/api/) primește request-ul și validează datele"),
    bullet("Prisma ORM execută interogarea la baza de date PostgreSQL"),
    bullet("Datele sunt returnate ca JSON la browser"),
    bullet("Componenta React actualizează interfața cu datele noi"),
    spacer(),

    heading2("3.3 Sistemul de Roluri"),
    spacer(),
    makeTable(
      ["Rol", "Permisiuni"],
      [
        ["ADMIN", "Acces complet la panoul /admin — utilizatori, setări, toate funcționalitățile"],
        ["EDITOR", "Poate crea și modifica conținut (articole, chestionare)"],
        ["VIEWER", "Poate vizualiza chestionarele alocate și dashboard-ul personal"],
      ]
    ),
    spacer(),

    // ── 4. Funcționalități
    heading1("4. Funcționalitățile Platformei"),

    heading2("4.1 Pagini Publice (Marketing)"),
    bullet("Acasă — prezentarea serviciilor de digitalizare"),
    bullet("Servicii — detalii despre ofertele companiei"),
    bullet("Prețuri — planuri de abonament cu integrare Stripe"),
    bullet("Blog — articole despre digitalizare"),
    bullet("Contact — formular de contact cu trimitere email"),
    bullet("Chestionare publice — completarea chestionarelor fără cont"),
    spacer(),

    heading2("4.2 Panoul de Administrare (/admin)"),
    spacer(),
    makeTable(
      ["Secțiune", "Funcționalitate"],
      [
        ["Dashboard", "Statistici rapide, chestionare recente, activitate"],
        ["Chestionare", "Creare, editare, publicare, duplicare chestionare"],
        ["Lead-uri", "Gestionarea companiilor care au completat chestionare"],
        ["Programări", "Calendar, aprobare/respingere ședințe consultanță"],
        ["Analytics", "Grafice, funnel conversie, surse trafic"],
        ["Conținut (Blog)", "Editare articole cu editor TipTap"],
        ["Setări → General", "Informații cont, fus orar, limbă"],
        ["Setări → Securitate", "Parolă, 2FA, jurnale activitate"],
        ["Setări → Echipă", "Invitare membri, modificare roluri"],
        ["Setări → Bază de date", "Statistici și export date"],
        ["Setări → API", "Cheie API (în curs de dezvoltare)"],
        ["Setări → Notificări", "Preferințe notificări (în curs de dezvoltare)"],
      ]
    ),
    spacer(),

    new Paragraph({ children: [new PageBreak()] }),

    // ── 5. Ce am învățat
    heading1("5. Ce Am Învățat — Concepte și Competențe Dobândite"),

    heading2("5.1 Dezvoltare Web Full-Stack"),
    para("Am înțeles cum se leagă toate componentele unui proiect web modern:"),
    bullet("Frontend (ce vede utilizatorul): React, Next.js, Tailwind CSS", true),
    bullet("Backend (logica de server): API Routes, Prisma, PostgreSQL", true),
    bullet("Autentificare: NextAuth, sesiuni, middleware de protecție", true),
    bullet("Deployment: cum se construiește și optimizează o aplicație Next.js", true),
    spacer(),

    heading2("5.2 TypeScript"),
    para("Proiectul este scris 100% în TypeScript, limbaj care adaugă tipuri statice peste JavaScript:"),
    codeBlock("interface User {"),
    codeBlock("  id: string;"),
    codeBlock("  name: string | null;"),
    codeBlock('  role: "ADMIN" | "EDITOR" | "VIEWER";'),
    codeBlock("}"),
    spacer(),
    para("Am învățat să definesc interfețe și tipuri, să înțeleg erorile de tip și să verific tipurile cu npx tsc --noEmit."),
    spacer(),

    heading2("5.3 Design și UI/UX"),
    para("Am aplicat și aprofundat principii de design:"),
    bullet("Contrast și lizibilitate — diferența dintre text pe fundal deschis vs. întunecat"),
    bullet("Sisteme de culori consistente — am definit și aplicat o paletă unificată:"),
    subBullet("Cappuccino: #705335 — butoane principale de acțiune"),
    subBullet("Verde brand: #7FA34A — stări active, tab-uri selectate"),
    subBullet("Crem: #FAF6EE — fundaluri secundare, hover"),
    subBullet("Cărbune: #3B352F — text principal, contrast maxim"),
    bullet("Spațiere și aliniere — padding, margin, gap cu Tailwind"),
    bullet("Design responsive — adaptarea layout-ului pentru mobile vs. desktop"),
    bullet("Micro-animații — tranziții subtile pentru hover și schimbări de stare"),
    spacer(),

    heading2("5.4 Baze de Date Relaționale"),
    para("Prin Prisma Schema am înțeles conceptele fundamentale:"),
    bullet("Modele/Tabele — structura datelor (User, Lead, Questionnaire etc.)"),
    bullet("Relații 1-la-N — un utilizator poate avea mai multe lead-uri"),
    bullet("Relații N-la-N — utilizatori ↔ chestionare accesibile"),
    bullet("Enumerații — valori fixe pentru roluri (ADMIN, EDITOR) și statusuri (ACTIVE, PENDING)"),
    bullet("Indecși — optimizarea căutărilor frecvente în baza de date"),
    spacer(),

    heading2("5.5 API REST"),
    para("Am înțeles cum funcționează comunicarea client-server prin API:"),
    spacer(),
    makeTable(
      ["Metodă HTTP", "Acțiune", "Exemplu"],
      [
        ["GET", "Citire date", "GET /api/admin/team → lista utilizatorilor"],
        ["POST", "Creare date noi", "POST /api/admin/questionnaires → chestionar nou"],
        ["PATCH", "Actualizare parțială", "PATCH /api/admin/team/:id → modificare rol"],
        ["DELETE", "Ștergere", "DELETE /api/admin/leads/:id → șterge lead"],
      ]
    ),
    spacer(),
    para("Status codes HTTP importante: 200 (OK), 201 (Created), 400 (Bad Request), 401 (Unauthorized), 404 (Not Found), 500 (Server Error)"),
    spacer(),

    heading2("5.6 Securitate Web"),
    para("Am înțeles aspecte de securitate implementate în proiect:"),
    bullet("Autentificare vs. Autorizare — cine ești vs. ce ai voie să faci"),
    bullet("JWT Tokens — token-uri criptate pentru sesiuni"),
    bullet("Two-Factor Authentication (2FA) — strat suplimentar de securitate la login"),
    bullet("Trusted Devices — dispozitive de încredere (skip 2FA pe dispozitive cunoscute)"),
    bullet("Security Logs — jurnalizarea evenimentelor de autentificare (login, logout, eșecuri)"),
    spacer(),

    heading2("5.7 Lucrul cu un Proiect Real"),
    para("Am dezvoltat competențe esențiale pentru munca în echipă:"),
    bullet("Înțelegerea și extinderea unui proiect existent, nu creat de la zero"),
    bullet("Citirea și înțelegerea codului scris de alte persoane"),
    bullet("Identificarea și corectarea bug-urilor (debugging)"),
    bullet("Adaptarea la cerințele unui beneficiar real, modificări iterative bazate pe feedback"),
    bullet("Gândirea sistemică — o modificare poate afecta mai multe componente"),
    spacer(),

    new Paragraph({ children: [new PageBreak()] }),

    // ── 6. Modificări concrete
    heading1("6. Modificările Concrete Realizate"),

    heading2("6.1 Redesign Visual al Panoului de Administrare"),
    para("Problema inițială: Panoul de administrare folosea o temă dark (întunecat) cu fundal negru-maro, care părea nepotrivit și greu de citit."),
    para("Soluția aplicată: Am migrat complet interfața la o temă deschisă (light mode) cu stil editorial/ziar:"),
    spacer(),
    makeTable(
      ["Element", "Culoare veche (dark)", "Culoare nouă (light)"],
      [
        ["Fundal principal", "#1A110A (negru)", "#EADCC9 (cappuccino deschis)"],
        ["Sidebar", "Gradient negru-maro", "#FAF6EE (crem)"],
        ["Card-uri", "#2D1F15 (maro închis)", "#FFFFFF alb, borduri #F1E8DA"],
        ["Text principal", "text-amber-100 (galben palid)", "#3B352F (cărbune închis)"],
        ["Text secundar", "text-amber-200/60 (galben palid)", "#6C665F (gri cald)"],
        ["Butoane principale", "bg-amber-600 text-black", "#705335 bg cu text-white"],
      ]
    ),
    spacer(),

    heading2("6.2 Corectarea Contrastului Butoanelor și Tab-urilor"),
    para("Problema: Butoanele active (filtre, tab-uri) aveau text invizibil — text întunecat pe fundal tot întunecat."),
    para("Soluția: Am schimbat toate stările active la bg-[#7FA34A] text-white pentru contrast maxim. Fișiere modificate:"),
    bullet("admin-questionnaires-client.tsx — filtrele Toate/Publicate/Draft și Toate Categoriile/HR/Digital"),
    bullet("admin-analytics-client.tsx — selectorul de perioadă 30 zile/90 zile/1 an"),
    bullet("settings-sidebar.tsx — meniu-ul de navigare din Setări"),
    bullet("admin-dashboard-client.tsx — butonul + Chestionar Nou"),
    spacer(),

    heading2("6.3 Redesignul Tabelului de Echipă (Settings → Team)"),
    para("Am redesenat complet secțiunea Setări → Echipă pentru a se potrivi cu noul stil editorial:"),
    bullet("Header tabel: fundal crem #FAF6EE, text vizibil #6C665F"),
    bullet("Rânduri: separatoare din culoare #F1E8DA, hover crem subtil"),
    bullet("Avatar utilizator: pătrat (în loc de cerc), bordură subtilă #F1E8DA"),
    bullet("Badge-uri rol (Admin, Editor, Viewer): colțuri pătrate, borduri vizibile colorate"),
    bullet("Badge-uri status (Active, Pending, Inactive): pătrate, culori semantice (verde/portocaliu/roșu)"),
    bullet("Butoane acțiuni: hover cu fundal crem, fără rotunjire excesivă"),
    spacer(),

    heading2("6.4 Eliminarea Claselor Dark Mode"),
    para("Am descoperit că proiectul conținea clase CSS de tipul dark:bg-[...] și dark:text-[...] care suprascriau culorile theme-ului deschis pe unele componente. Am creat un script Node.js care a eliminat automat aceste clase din toate componentele admin (components/admin/ și app/admin/)."),
    spacer(),

    heading2("6.5 Pagina Principală — Curățarea Secțiunii Parteneri"),
    para("La cererea beneficiarului, am golit lista de companii din secțiunea Companii care au încredere în noi de pe pagina principală, pregătind-o pentru popularea ulterioară cu date reale."),
    spacer(),

    new Paragraph({ children: [new PageBreak()] }),

    // ── 7. Concepte de programare
    heading1("7. Concepte de Programare Aplicate"),

    heading2("7.1 Componente React și Props"),
    codeBlock("// O componentă primește date prin 'props' și afișează UI"),
    codeBlock("function KpiCard({ label, value, icon: Icon }) {"),
    codeBlock("  return ("),
    codeBlock("    <div className='card'>"),
    codeBlock("      <Icon className='size-4' />"),
    codeBlock("      <p>{label}: {value}</p>"),
    codeBlock("    </div>"),
    codeBlock("  );"),
    codeBlock("}"),
    codeBlock(""),
    codeBlock("// Utilizarea componentei:"),
    codeBlock("<KpiCard label='Total Leads' value={42} icon={Users} />"),
    spacer(),

    heading2("7.2 State Management cu useState"),
    codeBlock("// useState păstrează date care se pot schimba"),
    codeBlock('const [filter, setFilter] = useState("all");'),
    codeBlock(""),
    codeBlock("// La click, actualizăm starea → React re-randează UI"),
    codeBlock('<button onClick={() => setFilter("published")}>'),
    codeBlock("  Publicate"),
    codeBlock("</button>"),
    spacer(),

    heading2("7.3 Comunicare cu Server-ul prin fetch()"),
    codeBlock("// Request PATCH pentru modificarea rolului unui utilizator"),
    codeBlock("const res = await fetch(`/api/admin/team/${userId}`, {"),
    codeBlock('  method: "PATCH",'),
    codeBlock('  headers: { "Content-Type": "application/json" },'),
    codeBlock('  body: JSON.stringify({ role: "ADMIN" }),'),
    codeBlock("});"),
    codeBlock(""),
    codeBlock('if (!res.ok) throw new Error("Eroare la modificarea rolului");'),
    codeBlock("const updatedUser = await res.json();"),
    spacer(),

    // ── 8. Instrumente
    heading1("8. Instrumente de Dezvoltare Utilizate"),
    spacer(),
    makeTable(
      ["Instrument", "Utilizare"],
      [
        ["VS Code", "Editor de cod principal cu extensii pentru TypeScript și React"],
        ["Terminal PowerShell", "Rularea comenzilor npm, node, npx"],
        ["npm run dev", "Pornirea serverului de development local (localhost:3000)"],
        ["npm run build", "Construirea versiunii de producție optimizate"],
        ["npx tsc --noEmit", "Verificarea tipurilor TypeScript fără compilare"],
        ["Git", "Versionarea codului sursă"],
        ["Prisma Studio", "Vizualizarea și editarea datelor din baza de date"],
      ]
    ),
    spacer(),

    // ── 9. Concluzii
    heading1("9. Concluzii"),

    heading2("9.1 Competențe Dobândite"),
    para("Această perioadă de practică mi-a oferit o expunere reală la:"),
    bullet("Ecosistemul JavaScript modern: Node.js, React, Next.js, TypeScript", true),
    bullet("Lucrul cu o bază de cod existentă: înțelegerea și extinderea unui proiect real", true),
    bullet("Design de interfețe: principii de contrast, accesibilitate și consistență vizuală", true),
    bullet("Debugging: identificarea și corectarea problemelor în cod", true),
    bullet("Munca iterativă: adaptarea la cerințele unui beneficiar real", true),
    bullet("Gândirea sistemică: înțelegerea impactului modificărilor în întregul sistem", true),
    spacer(),

    heading2("9.2 Lecția Principală"),
    para(
      "Cel mai important lucru pe care l-am învățat este că dezvoltarea software este un proces iterativ. " +
      "Rareori o implementare este perfectă din prima. Feedback-ul utilizatorilor este esențial pentru a " +
      "rafina și îmbunătăți continuu produsul."
    ),
    para(
      "De asemenea, am înțeles importanța lizibilității codului, a consistenței stilistice și a " +
      "comunicării clare cu beneficiarul pentru a livra exact ce are nevoie."
    ),
    spacer(),

    // ── 10. Bibliografie
    heading1("10. Bibliografie și Resurse"),
    bullet("Next.js Documentation — https://nextjs.org/docs"),
    bullet("Prisma Documentation — https://prisma.io/docs"),
    bullet("Tailwind CSS Documentation — https://tailwindcss.com/docs"),
    bullet("React Documentation — https://react.dev"),
    bullet("NextAuth / Auth.js Documentation — https://authjs.dev"),
    bullet("Recharts Documentation — https://recharts.org"),
    bullet("TipTap Editor Documentation — https://tiptap.dev"),
    bullet("TypeScript Handbook — https://www.typescriptlang.org/docs"),
    bullet("Radix UI Documentation — https://radix-ui.com"),
    bullet("shadcn/ui Documentation — https://ui.shadcn.com"),
    spacer(),
    spacer(),
    new Paragraph({
      children: [
        new TextRun({
          text: 'Documentatie generata in cadrul practicii de vara 2026 \u2014 Universitatea "Stefan cel Mare" Suceava',
          italics: true,
          size: 18,
          color: COLORS.muted,
        }),
      ],
      alignment: AlignmentType.CENTER,
      spacing: { before: 400 },
    }),
  ];

  return new Document({
    creator: "Cioban Emanuel",
    title: "Documentație Practică — VreauDigitalizare",
    description: "Documentație de practică pentru proiectul VreauDigitalizare",
    styles: {
      default: {
        document: {
          run: {
            font: "Calibri",
            size: 22,
            color: COLORS.charcoal,
          },
        },
        heading1: {
          run: {
            font: "Calibri",
            size: 40,
            bold: true,
            color: COLORS.cappuccino,
          },
          paragraph: {
            spacing: { before: 480, after: 200 },
            border: {
              bottom: { style: BorderStyle.SINGLE, size: 8, color: COLORS.cappuccino },
            },
          },
        },
        heading2: {
          run: {
            font: "Calibri",
            size: 28,
            bold: true,
            color: COLORS.heading2,
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: convertInchesToTwip(1),
              bottom: convertInchesToTwip(1),
              left: convertInchesToTwip(1.2),
              right: convertInchesToTwip(1.2),
            },
          },
        },
        children,
      },
    ],
  });
}

// ── Generate file ────────────────────────────────────────────────────────────

async function main() {
  console.log("Generating Word document...");
  const doc = buildDoc();
  const buffer = await Packer.toBuffer(doc);
  const outPath = path.join(__dirname, "Documentatie_Practica_Cioban_Emanuel.docx");
  fs.writeFileSync(outPath, buffer);
  console.log(`✅ Done! File saved to: ${outPath}`);
}

main().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
