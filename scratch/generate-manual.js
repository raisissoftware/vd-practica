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
  convertInchesToTwip,
} = require("docx");
const fs = require("fs");
const path = require("path");

const C = {
  cappuccino: "705335",
  green: "7FA34A",
  cream: "FAF6EE",
  charcoal: "3B352F",
  muted: "6C665F",
  border: "F1E8DA",
  white: "FFFFFF",
  lightGreen: "EEF5E4",
  red: "DC2626",
  blue: "2563EB",
};

// ── Helpers ──────────────────────────────────────────────────────────────────

function h1(text) {
  return new Paragraph({
    children: [new TextRun({ text, bold: true, size: 40, color: C.cappuccino, font: "Calibri" })],
    spacing: { before: 480, after: 200 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: C.cappuccino } },
  });
}

function h2(text) {
  return new Paragraph({
    children: [new TextRun({ text, bold: true, size: 28, color: C.cappuccino, font: "Calibri" })],
    spacing: { before: 360, after: 140 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: C.border } },
  });
}

function h3(text) {
  return new Paragraph({
    children: [new TextRun({ text, bold: true, size: 24, color: C.green, font: "Calibri" })],
    spacing: { before: 260, after: 100 },
  });
}

function p(text) {
  return new Paragraph({
    children: [new TextRun({ text, size: 22, color: C.charcoal, font: "Calibri" })],
    spacing: { before: 80, after: 80 },
  });
}

function bold(text) {
  return new Paragraph({
    children: [new TextRun({ text, size: 22, color: C.charcoal, bold: true, font: "Calibri" })],
    spacing: { before: 80, after: 80 },
  });
}

function bullet(text, isBold = false) {
  return new Paragraph({
    children: [new TextRun({ text, size: 22, color: C.charcoal, bold: isBold, font: "Calibri" })],
    bullet: { level: 0 },
    spacing: { before: 50, after: 50 },
  });
}

function sub(text) {
  return new Paragraph({
    children: [new TextRun({ text, size: 20, color: C.muted, font: "Calibri" })],
    bullet: { level: 1 },
    spacing: { before: 40, after: 40 },
  });
}

function note(text) {
  return new Paragraph({
    children: [
      new TextRun({ text: "NOTA: ", bold: true, size: 20, color: C.cappuccino, font: "Calibri" }),
      new TextRun({ text, size: 20, color: C.muted, font: "Calibri", italics: true }),
    ],
    shading: { type: ShadingType.SOLID, fill: "FDF8F0", color: "FDF8F0" },
    border: { left: { style: BorderStyle.SINGLE, size: 10, color: C.cappuccino } },
    indent: { left: 200 },
    spacing: { before: 100, after: 100 },
  });
}

function tip(text) {
  return new Paragraph({
    children: [
      new TextRun({ text: "SFAT: ", bold: true, size: 20, color: C.green, font: "Calibri" }),
      new TextRun({ text, size: 20, color: C.charcoal, font: "Calibri" }),
    ],
    shading: { type: ShadingType.SOLID, fill: "F0F7E8", color: "F0F7E8" },
    border: { left: { style: BorderStyle.SINGLE, size: 10, color: C.green } },
    indent: { left: 200 },
    spacing: { before: 100, after: 100 },
  });
}

function spacer() {
  return new Paragraph({ text: "", spacing: { before: 80, after: 80 } });
}

function pageBreak() {
  return new Paragraph({ children: [new PageBreak()] });
}

function makeTable(headers, rows) {
  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map(h =>
      new TableCell({
        children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, size: 20, color: C.white, font: "Calibri" })], alignment: AlignmentType.CENTER })],
        shading: { type: ShadingType.SOLID, fill: C.cappuccino, color: C.cappuccino },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
      })
    ),
  });
  const dataRows = rows.map((row, ri) =>
    new TableRow({
      children: row.map(cell =>
        new TableCell({
          children: [new Paragraph({ children: [new TextRun({ text: cell, size: 20, color: C.charcoal, font: "Calibri" })] })],
          shading: { type: ShadingType.SOLID, fill: ri % 2 === 0 ? C.white : "FAF6EE", color: ri % 2 === 0 ? C.white : "FAF6EE" },
          margins: { top: 60, bottom: 60, left: 120, right: 120 },
        })
      ),
    })
  );
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [headerRow, ...dataRows],
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: C.border },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: C.border },
      left: { style: BorderStyle.SINGLE, size: 4, color: C.border },
      right: { style: BorderStyle.SINGLE, size: 4, color: C.border },
      insideH: { style: BorderStyle.SINGLE, size: 4, color: C.border },
      insideV: { style: BorderStyle.SINGLE, size: 4, color: C.border },
    },
  });
}

function titlePage() {
  return [
    new Paragraph({ text: "", spacing: { before: 800 } }),
    new Paragraph({
      children: [new TextRun({ text: "MANUAL DE UTILIZARE", bold: true, size: 64, color: C.cappuccino, font: "Calibri" })],
      alignment: AlignmentType.CENTER,
      spacing: { before: 200, after: 160 },
    }),
    new Paragraph({
      children: [new TextRun({ text: "Platforma VreauDigitalizare", bold: true, size: 36, color: C.charcoal, font: "Calibri" })],
      alignment: AlignmentType.CENTER,
      spacing: { before: 80, after: 60 },
    }),
    new Paragraph({
      children: [new TextRun({ text: "Ghid complet pentru utilizatori si administratori", size: 26, color: C.muted, italics: true, font: "Calibri" })],
      alignment: AlignmentType.CENTER,
      spacing: { before: 40, after: 400 },
    }),
    new Paragraph({
      border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: C.cappuccino } },
      spacing: { before: 200, after: 400 },
    }),
    new Paragraph({
      children: [new TextRun({ text: "vreaudigitalizare.eu", size: 22, color: C.muted, font: "Calibri" })],
      alignment: AlignmentType.CENTER,
      spacing: { before: 200 },
    }),
    new Paragraph({
      children: [new TextRun({ text: "Versiunea 1.0  |  Iulie 2026", size: 20, color: C.muted, italics: true, font: "Calibri" })],
      alignment: AlignmentType.CENTER,
      spacing: { before: 60 },
    }),
    pageBreak(),
  ];
}

// ── Build document ────────────────────────────────────────────────────────────

function buildDoc() {
  const children = [
    ...titlePage(),

    // ── CUPRINS (manual)
    h1("Cuprins"),
    p("1. Prezentare generala a platformei"),
    p("2. Pagini publice — navigare pe site"),
    p("   2.1 Pagina principala (Acasa)"),
    p("   2.2 Pagina Servicii"),
    p("   2.3 Pagina Preturi"),
    p("   2.4 Pagina Blog"),
    p("   2.5 Pagina Contact"),
    p("   2.6 Chestionare publice"),
    p("3. Crearea unui cont si autentificarea"),
    p("   3.1 Inregistrare cont nou"),
    p("   3.2 Autentificare (Login)"),
    p("   3.3 Recuperare parola"),
    p("   3.4 Autentificare in doi pasi (2FA)"),
    p("4. Dashboard utilizator"),
    p("   4.1 Chestionarele mele"),
    p("   4.2 Grafice si rapoarte"),
    p("   4.3 Facturare si abonament"),
    p("   4.4 Setarile contului personal"),
    p("5. Panoul de administrare (Admin)"),
    p("   5.1 Dashboard Admin"),
    p("   5.2 Chestionare"),
    p("   5.3 Lead-uri"),
    p("   5.4 Programari (Calendar)"),
    p("   5.5 Analytics"),
    p("   5.6 Continut (Blog)"),
    p("   5.7 Setari Admin"),
    p("6. Intrebari frecvente"),
    pageBreak(),

    // ── 1. Prezentare generala
    h1("1. Prezentare Generala a Platformei"),
    p("VreauDigitalizare este o platforma web dedicata IMM-urilor din Romania care doresc sa isi evalueze nivelul de maturitate digitala si sa primeasca consultanta specializata pentru transformare digitala."),
    p("Platforma ofera urmatoarele servicii principale:"),
    bullet("Evaluarea maturitatii digitale prin chestionare specializate"),
    bullet("Rapoarte AI personalizate despre nivelul de digitalizare"),
    bullet("Rezervarea de consultante cu expertii platformei"),
    bullet("Articole si ghiduri despre digitalizare"),
    bullet("Dashboard personal pentru urmarirea progresului"),
    spacer(),
    makeTable(
      ["Tip utilizator", "Acces", "Descriere"],
      [
        ["Vizitator", "Public", "Poate naviga pe pagini publice si completa chestionare fara cont"],
        ["Utilizator inregistrat", "/dashboard", "Acces la chestionarele sale, rapoarte si setari cont"],
        ["Admin / Editor", "/admin", "Acces complet la panoul de administrare"],
      ]
    ),
    pageBreak(),

    // ── 2. Pagini publice
    h1("2. Pagini Publice — Navigare pe Site"),
    p("Pagina publica a platformei este accesibila oricui, fara a fi necesara crearea unui cont."),
    spacer(),

    h2("2.1 Pagina Principala (Acasa)"),
    p("Adresa: https://vreaudigitalizare.eu sau http://localhost:3000 (in mod local)"),
    spacer(),
    p("Sectiunile paginii principale, de sus in jos:"),
    spacer(),
    makeTable(
      ["Sectiune", "Ce contine", "Ce poti face"],
      [
        ["Hero (Banner principal)", "Titlu, subtitlu, buton principal de actiune", "Click pe butonul de CTA pentru a incepe evaluarea sau a face o programare"],
        ["Servicii", "Carduri cu serviciile oferite (Evaluare, Automatizare, CRM, Cloud)", "Citesti despre fiecare serviciu oferit"],
        ["Cum functioneaza", "Pasi numerotati (timeline)", "Intelegi procesul de onboarding"],
        ["Evaluare digitala (CTA)", "Buton de acces rapid la chestionar", "Click pentru a accesa chestionarul de evaluare"],
        ["Rezultate & Dovezi", "Statistici, testimoniale", "Vizualizezi rezultatele altor clienti"],
        ["Blog Preview", "Ultimele 3 articole publicate", "Click pe un articol pentru a-l citi integral"],
        ["Formular de contact rapid", "Camp email + buton", "Trimiti adresa de email pentru a fi contactat"],
        ["Intrebari frecvente (FAQ)", "Lista de intrebari si raspunsuri", "Click pe o intrebare pentru a extinde raspunsul"],
        ["Call to Action final", "Buton de actiune pentru programare", "Click pentru a rezerva o consultanta"],
      ]
    ),
    spacer(),
    note("Bara de navigare (meniu) din partea de sus a paginii este vizibila pe toate paginile publice. Contine linkuri catre: Acasa, Servicii, Preturi, Blog, Contact si butonul de Login/Inregistrare."),
    spacer(),

    h2("2.2 Pagina Servicii"),
    p("Adresa: /services"),
    p("Prezinta in detaliu toate serviciile oferite de platforma: evaluare maturitate digitala, automatizari de procese, implementare CRM/ERP, migrare in cloud. Fiecare serviciu are o descriere, avantaje si un buton de contact."),
    spacer(),

    h2("2.3 Pagina Preturi"),
    p("Adresa: /pricing"),
    p("Afiseaza planurile de abonament disponibile. Fiecare plan are:"),
    bullet("Numele planului (ex: Basic, Pro, Enterprise)"),
    bullet("Pretul lunar"),
    bullet("Lista de functionalitati incluse (bifate sau cu X)"),
    bullet("Buton de achizitionare (integrat cu Stripe)"),
    spacer(),
    tip("Daca apesi pe butonul de achizitionare fara a fi autentificat, vei fi redirectat automat catre pagina de Login."),
    spacer(),

    h2("2.4 Pagina Blog"),
    p("Adresa: /blog"),
    p("Afiseaza toate articolele publicate de echipa VreauDigitalizare. Poti:"),
    bullet("Rasfoieste articolele din lista"),
    bullet("Filtreaza articolele dupa categorie (click pe o categorie din bara laterala)"),
    bullet("Cauta articole dupa cuvinte cheie"),
    bullet("Click pe un articol pentru a-l citi integral"),
    spacer(),
    p("Pe pagina unui articol individual vei gasi:"),
    bullet("Titlul si categoria articolului"),
    bullet("Data publicarii si timpul estimat de citire"),
    bullet("Continutul formatat (titluri, liste, imagini)"),
    bullet("Articole similare recomandate la final"),
    spacer(),

    h2("2.5 Pagina Contact"),
    p("Adresa: /contact"),
    p("Formularul de contact contine urmatoarele campuri:"),
    bullet("Nume complet (obligatoriu)"),
    bullet("Adresa de email (obligatorie)"),
    bullet("Mesajul tau (obligatoriu)"),
    bullet("Butonul 'Trimite mesajul'"),
    spacer(),
    tip("Dupa trimitere vei primi un email de confirmare. Echipa te va contacta in cel mult 24-48 de ore lucratoare."),
    spacer(),

    h2("2.6 Chestionare Publice"),
    p("Adresa: /chestionare"),
    p("Lista tuturor chestionarelor publicate, accesibile fara cont. Poti:"),
    bullet("Vedea toate chestionarele disponibile (titlu, descriere, timp estimat)"),
    bullet("Click pe un chestionar pentru a-l completa"),
    bullet("La finalul chestionarului primesti un raport cu scorul tau de digitalizare"),
    spacer(),
    p("In timpul completarii chestionarului:"),
    bullet("Raspunzi la intrebari in ordine (text, alegere multipla, rating, etc.)"),
    bullet("Unele intrebari sunt obligatorii (marcate cu *)"),
    bullet("Poti naviga inapoi la intrebarea anterioara"),
    bullet("La final completezi datele de contact (Nume, Email, Telefon) si trimiti"),
    pageBreak(),

    // ── 3. Cont si autentificare
    h1("3. Crearea unui Cont si Autentificarea"),

    h2("3.1 Inregistrare Cont Nou"),
    p("Adresa: /register"),
    p("Pasi pentru crearea unui cont:"),
    bullet("1. Mergi la pagina de inregistrare (click pe 'Inregistreaza-te' din meniu)"),
    bullet("2. Completeaza formularul:"),
    sub("Nume complet"),
    sub("Adresa de email valida"),
    sub("Parola (minim 8 caractere)"),
    sub("Confirmare parola"),
    bullet("3. Apasa butonul 'Creeaza cont'"),
    bullet("4. Vei primi un email de confirmare — verifica inbox-ul si apasa pe link"),
    bullet("5. Dupa confirmare, te poti autentifica"),
    spacer(),

    h2("3.2 Autentificare (Login)"),
    p("Adresa: /login"),
    p("Completeaza:"),
    bullet("Email-ul cu care ai creat contul"),
    bullet("Parola"),
    bullet("Apasa 'Intra in cont'"),
    spacer(),
    note("Daca ai activata autentificarea in doi pasi (2FA), vei fi redirectat la un pas suplimentar de verificare prin cod."),
    spacer(),

    h2("3.3 Recuperare Parola"),
    p("Adresa: /forgot-password"),
    p("Daca ai uitat parola:"),
    bullet("1. Click pe 'Ai uitat parola?' de pe pagina de Login"),
    bullet("2. Introdu adresa de email a contului tau"),
    bullet("3. Apasa 'Trimite link de resetare'"),
    bullet("4. Verifica email-ul si urmareste instructiunile din mesaj"),
    bullet("5. Introdu noua parola de doua ori si confirma"),
    spacer(),

    h2("3.4 Autentificare in Doi Pasi (2FA)"),
    p("Daca adminul a activat 2FA pentru contul tau sau daca l-ai activat tu din setari:"),
    bullet("Dupa introducerea parolei, vei vedea o pagina cu un camp pentru cod"),
    bullet("Introdu codul din aplicatia de autentificare (ex: Google Authenticator)"),
    bullet("Sau apasa 'Trimite cod pe email' pentru a primi codul prin email"),
    bullet("Introdu codul primit si apasa 'Verifica'"),
    spacer(),
    tip("Poti marca dispozitivul ca 'de incredere' (Trusted Device) pentru a evita verificarea 2FA pe 30 de zile."),
    pageBreak(),

    // ── 4. Dashboard utilizator
    h1("4. Dashboard Utilizator"),
    p("Adresa: /dashboard (disponibila doar dupa autentificare)"),
    p("Dupa autentificare, utilizatorii inregistrati ajung in dashboard-ul lor personal."),
    spacer(),

    h2("4.1 Chestionarele Mele"),
    p("Prima sectiune din dashboard afiseaza chestionarele la care ai acces. Poti:"),
    bullet("Vedea lista chestionarelor disponibile pentru contul tau"),
    bullet("Click pe un chestionar pentru a-l completa sau relua"),
    bullet("Vizualiza scorul si raportul anterior (daca ai completat deja)"),
    spacer(),

    h2("4.2 Grafice si Rapoarte"),
    p("Adresa: /dashboard/charts"),
    p("Afiseaza grafice cu evolutia scorurilor tale de digitalizare in timp, comparatii pe categorii si recomandari personalizate de imbunatatire."),
    spacer(),

    h2("4.3 Facturare si Abonament"),
    p("Adresa: /dashboard/billing"),
    p("Gestioneaza abonamentul tau:"),
    bullet("Vizualizeaza planul curent activ"),
    bullet("Actualizeaza metoda de plata (card bancar)"),
    bullet("Descarca facturile anterioare"),
    bullet("Upgradeaza sau anuleaza abonamentul"),
    spacer(),

    h2("4.4 Setarile Contului Personal"),
    p("Adresa: /dashboard/settings"),
    p("Modifica informatiile contului tau:"),
    bullet("Nume, email, fotografie de profil"),
    bullet("Parola curenta si noua parola"),
    bullet("Preferinte de limbа si fus orar"),
    bullet("Activare/Dezactivare autentificare in doi pasi (2FA)"),
    bullet("Dispozitive de incredere (poti revoca accesul de pe anumite dispozitive)"),
    bullet("Jurnal de activitate (ultimele autentificari, IP-uri)"),
    pageBreak(),

    // ── 5. Panoul de administrare
    h1("5. Panoul de Administrare (Admin)"),
    p("Adresa: /admin (disponibila doar pentru utilizatori cu rol ADMIN sau EDITOR)"),
    p("Panoul de administrare contine toate instrumentele pentru gestionarea platformei. In stanga se afla bara laterala (sidebar) cu meniu de navigare."),
    spacer(),
    makeTable(
      ["Pictograma in sidebar", "Sectiunea", "Descriere scurta"],
      [
        ["Grid / Casa", "Dashboard", "Vedere de ansamblu cu statistici"],
        ["Lista cu bifа", "Chestionare", "Creare si gestionare chestionare"],
        ["Persoana", "Lead-uri", "Companiile care au completat chestionare"],
        ["Calendar", "Programari", "Managementul sedintelor de consultanta"],
        ["Grafic", "Analytics", "Statistici detaliate si grafice"],
        ["Document", "Continut (Blog)", "Scriere si publicare articole"],
        ["Roti dintate", "Setari", "Configurare platforma si echipa"],
      ]
    ),
    spacer(),

    h2("5.1 Dashboard Admin"),
    p("Adresa: /admin"),
    p("Pagina principala a panoului de admin. Afiseaza:"),
    bullet("Carduri cu statistici rapide: total lead-uri, chestionare active, rata de conversie, leads per chestionar"),
    bullet("Butonul '+ Chestionar Nou' (maro-cappuccino) — click pentru a crea un chestionar nou"),
    bullet("Lista ultimelor chestionare create"),
    bullet("Activitate recenta a platformei"),
    spacer(),
    note("Butonul '+ Chestionar Nou' din coltul dreapta sus al Dashboard-ului te redirecteaza direct la pagina de creare a unui chestionar nou."),
    spacer(),

    h2("5.2 Chestionare"),
    p("Adresa: /admin/questionnaires"),
    spacer(),
    h3("Vizualizarea listei de chestionare"),
    p("In aceasta pagina vei vedea toate chestionarele create. Poti filtra dupa:"),
    bullet("Status: Toate | Publicate | Draft (tab-uri verzi cu text alb)"),
    bullet("Categorie: Toate Categoriile | HR | Digital"),
    bullet("Cauta dupa titlu folosind bara de search"),
    spacer(),

    h3("Creare chestionar nou"),
    bullet("1. Apasa butonul '+ Chestionar Nou' (verde sau cappuccino)"),
    bullet("2. Completeaza titlul si descrierea"),
    bullet("3. Selecteaza categoria (HR / Digital)"),
    bullet("4. Apasa 'Salveaza Draft'"),
    bullet("5. Adauga intrebarile (vezi mai jos)"),
    spacer(),

    h3("Tipuri de intrebari disponibile"),
    makeTable(
      ["Tip intrebare", "Descriere"],
      [
        ["TEXT", "Camp text scurt (raspuns liber, o linie)"],
        ["TEXTAREA", "Camp text lung (paragraf, raspuns extins)"],
        ["SINGLE_CHOICE", "Alegere unica din mai multe optiuni (radio buttons)"],
        ["MULTIPLE_CHOICE", "Alegere multipla (checkbox-uri)"],
        ["DROPDOWN", "Lista derulanta cu optiuni"],
        ["RATING", "Scala de evaluare cu stele (1-5)"],
        ["YES_NO", "Intrebare Da / Nu"],
        ["NUMERIC", "Camp numeric (cifre)"],
        ["EMAIL", "Camp email cu validare automata"],
        ["PHONE", "Camp telefon"],
        ["DATE", "Selector de data (calendar)"],
      ]
    ),
    spacer(),

    h3("Actiuni pe un chestionar (iconite din dreapta fiecarui rand)"),
    bullet("Creion (Edit) — Modifica titlul, descrierea si intrebarile"),
    bullet("Ochi (Preview) — Previzualizeaza chestionarul asa cum il vad utilizatorii"),
    bullet("Rachetа (Publish) — Publica chestionarul (devine vizibil public)"),
    bullet("Copiere (Duplicate) — Creeaza o copie identica a chestionarului"),
    bullet("Link (Copy link) — Copiaza link-ul direct catre chestionar"),
    bullet("Pin — Fixeaza chestionarul in partea de sus a listei"),
    bullet("Cos de gunoi (Delete) — Sterge permanent chestionarul"),
    spacer(),
    note("Un chestionar in starea DRAFT nu este vizibil public. Trebuie Publicat pentru a fi accesibil utilizatorilor."),
    spacer(),

    h3("Generare cu AI"),
    p("In pagina de editare a unui chestionar, apasa butonul 'AI' sau 'Genereaza cu AI' din bara laterala dreapta. Descrie in cateva cuvinte ce vrei sa evalueze chestionarul, iar AI-ul va genera automat intrebarile potrivite."),
    spacer(),

    h2("5.3 Lead-uri"),
    p("Adresa: /admin/leads"),
    p("Afiseaza toate companiile si persoanele care au completat un chestionar pe platforma."),
    spacer(),
    h3("Informatii afisate pentru fiecare lead"),
    bullet("Numele si email-ul persoanei"),
    bullet("Chestionarul completat"),
    bullet("Scorul de digitalizare (0-100)"),
    bullet("Nivelul (Hot / Warm / Cold)"),
    bullet("Data completarii"),
    bullet("Status-ul (Nou, In lucru, Contactat, Inchis)"),
    spacer(),
    h3("Filtre disponibile"),
    bullet("Cauta dupa nume sau email"),
    bullet("Filtreaza dupa status"),
    bullet("Filtreaza dupa chestionar"),
    bullet("Filtreaza dupa perioada de timp"),
    bullet("Filtreaza dupa scor (Hot / Warm / Cold)"),
    spacer(),
    h3("Actiuni pe un lead"),
    bullet("Click pe un lead pentru a vedea detaliile complete si raportul AI"),
    bullet("Modifica status-ul lead-ului"),
    bullet("Descarca raportul ca fisier (Export)"),
    bullet("Sterge lead-ul"),
    spacer(),

    h2("5.4 Programari (Calendar)"),
    p("Adresa: /admin/appointments"),
    p("Gestioneaza sedintele de consultanta rezervate de clienti. Pagina are 3 tab-uri:"),
    spacer(),
    h3("Tab 1: Programari Primite"),
    p("Lista tuturor programarilor. Poti filtra dupa status:"),
    bullet("Toate — afiseaza toate programarile"),
    bullet("In asteptare — programari noi, neconfirmate"),
    bullet("Confirmate — programari aprobate"),
    bullet("Anulate — programari anulate"),
    bullet("Refuzate — programari respinse"),
    spacer(),
    p("Pe fiecare programare poti:"),
    bullet("Aproba — confirma programarea (buton verde)"),
    bullet("Rescheduleaza — propune o alta data"),
    bullet("Anuleaza — anuleaza programarea cu un motiv"),
    spacer(),
    h3("Tab 2: Program de Lucru & Setari"),
    p("Configureaza disponibilitatea ta:"),
    bullet("Activeaza sau dezactiveaza zilele din saptamana (toggle per zi)"),
    bullet("Seteaza ora de inceput si ora de sfarsit pentru fiecare zi"),
    bullet("Configureaza durata unui slot (ex: 30 sau 60 de minute)"),
    bullet("Adauga zile blocate (concedii, zile libere) prin selectorul de data"),
    bullet("Apasa 'Salveaza Setarile' pentru a confirma modificarile"),
    spacer(),
    h3("Tab 3: Statistici & Rapoarte"),
    p("Grafice cu evolutia programarilor: cate au fost confirmate, anulate, etc."),
    spacer(),

    h2("5.5 Analytics"),
    p("Adresa: /admin/analytics"),
    p("Pagina de statistici avansate a platformei. In coltul dreapta sus ai doua controale:"),
    bullet("Selector de perioada (tab-uri verzi): 30 zile | 90 zile | 1 an"),
    bullet("Buton 'Export CSV' — descarca datele ca fisier spreadsheet"),
    spacer(),
    p("Sectiunile paginii:"),
    bullet("KPI Cards (carduri cu indicatori cheie): Total Leads, Rata Conversie, Chestionare Active, Leads per Chestionar"),
    bullet("Grafic evolutie leads in timp (area chart)"),
    bullet("Conversion Funnel — cati vizitatori au inceput si finalizat chestionarul"),
    bullet("Surse de trafic (Google Organic, Social, Direct, Referral, Email)"),
    bullet("Heatmap pe zile ale saptamanii"),
    bullet("Top chestionare dupa numarul de lead-uri generate"),
    spacer(),

    h2("5.6 Continut (Blog)"),
    p("Adresa: /admin/content"),
    p("Creeaza si gestioneaza articolele de blog."),
    spacer(),
    h3("Creare articol nou"),
    bullet("1. Apasa butonul 'Articol Nou'"),
    bullet("2. Completeaza titlul articolului"),
    bullet("3. Scrie continutul in editorul TipTap (WYSIWYG)"),
    sub("Bara de formatare: Bold, Italic, Titluri (H1, H2, H3), Liste, Aliniere"),
    sub("Poti insera imagini (upload sau URL) si videoclipuri YouTube"),
    bullet("4. Seteaza categoria si tag-urile"),
    bullet("5. Adauga meta title si meta description pentru SEO"),
    bullet("6. Incarca o imagine de coperta"),
    bullet("7. Apasa 'Salveaza Draft' sau 'Publica'"),
    spacer(),
    note("Articolele in starea Draft nu sunt vizibile pe blog-ul public. Apasa 'Publica' pentru a le face accesibile."),
    spacer(),

    h2("5.7 Setari Admin"),
    p("Adresa: /admin/settings"),
    p("Bara laterala din Setari are 6 sectiuni:"),
    spacer(),

    h3("General"),
    p("Adresa: /admin/settings/general"),
    bullet("Modifica numele companiei, email-ul de contact"),
    bullet("Schimba fusul orar si limba implicita"),
    bullet("Apasa 'Salveaza Modificarile' pentru a confirma"),
    spacer(),

    h3("Security (Securitate)"),
    p("Adresa: /admin/settings/security"),
    bullet("Schimba parola contului de admin"),
    bullet("Activeaza sau dezactiveaza autentificarea in doi pasi (2FA)"),
    bullet("Vizualizeaza jurnalul de activitate (Security Log) — toate autentificarile recente cu IP si data"),
    bullet("Revoca accesul de pe dispozitivele de incredere"),
    spacer(),

    h3("Team (Echipa)"),
    p("Adresa: /admin/settings/team"),
    p("Gestioneaza membrii echipei care au acces la platforma:"),
    bullet("Invita un membru nou — apasa 'Invita Membru', introdu email-ul si rolul dorit"),
    bullet("Modifica rolul unui utilizator — apasa iconita creion din dreapta numelui"),
    sub("ADMIN: acces complet la toate functiile"),
    sub("EDITOR: poate crea si modifica continut"),
    sub("VIEWER: poate vizualiza chestionarele alocate"),
    bullet("Dezactiveaza/Activeaza un utilizator — apasa iconita persoana cu minus/plus"),
    bullet("Sterge un utilizator — apasa iconita cos de gunoi"),
    spacer(),
    note("Nu poti modifica rolul sau sterge propriul tau cont. Actiunile sunt dezactivate pentru randul tau (marcat cu badge-ul 'Tu')."),
    spacer(),

    h3("Database (Baza de date)"),
    p("Adresa: /admin/settings/database"),
    bullet("Vizualizeaza statisticile bazei de date (numar de inregistrari pe fiecare model)"),
    bullet("Exporta datele in format CSV"),
    spacer(),

    h3("API"),
    p("Adresa: /admin/settings/api"),
    bullet("Sectiune in curs de dezvoltare"),
    bullet("Va permite generarea si gestionarea cheilor API pentru integrari externe"),
    bullet("Apasa butonul 'Request Early Access' pentru a solicita acces anticipat"),
    spacer(),

    h3("Notifications (Notificari)"),
    p("Adresa: /admin/settings/notifications"),
    bullet("Sectiune in curs de dezvoltare"),
    bullet("Va permite configurarea notificarilor prin email si push"),
    pageBreak(),

    // ── 6. FAQ
    h1("6. Intrebari Frecvente (FAQ)"),
    spacer(),
    makeTable(
      ["Intrebare", "Raspuns"],
      [
        [
          "Nu pot sa ma autentific. Ce fac?",
          "Verifica ca ai introdus corect email-ul si parola. Apasa 'Ai uitat parola?' pentru a reseta. Daca problema persista, contacteaza adminul platformei."
        ],
        [
          "Cum schimb rolul unui utilizator?",
          "Mergi la /admin/settings/team, gaseste utilizatorul in lista si apasa iconita de creion din coloana Actiuni. Selecteaza noul rol si apasa Salveaza."
        ],
        [
          "Cum public un chestionar?",
          "Mergi la /admin/questionnaires, gaseste chestionarul in starea Draft si apasa iconita de racheta (Publish). Chestionarul devine imediat vizibil public."
        ],
        [
          "Cum adaug o zi de concediu / zi blocata in calendar?",
          "Mergi la /admin/appointments > Tab 'Program de Lucru & Setari' > sectiunea 'Zile Blocate' > selecteaza data din calendar si optional un motiv > apasa 'Adauga'."
        ],
        [
          "Pot sa vad ce raspunsuri a dat un lead la chestionar?",
          "Da. Mergi la /admin/leads si click pe lead-ul dorit. In pagina de detalii vei vedea toate raspunsurile impreuna cu raportul AI generat."
        ],
        [
          "Cum export datele lead-urilor?",
          "Din pagina /admin/leads, apasa butonul 'Export Toate' din bara de filtre. Se va descarca un fisier CSV cu toate lead-urile filtrate."
        ],
        [
          "Ce inseamna scorul Hot / Warm / Cold?",
          "Hot = scor mare de digitalizare (lead de calitate inalta). Warm = scor mediu. Cold = scor scazut (compania are nevoie de mult suport)."
        ],
        [
          "Cum generez un chestionar cu AI?",
          "In pagina de editare a unui chestionar, apasa butonul AI / Sparkles din bara laterala dreapta. Descrie ce doresti si AI-ul genereaza intrebarile automat."
        ],
      ]
    ),
    spacer(),
    spacer(),
    new Paragraph({
      children: [new TextRun({ text: "Manual de utilizare VreauDigitalizare  |  vreaudigitalizare.eu  |  Versiunea 1.0, Iulie 2026", italics: true, size: 18, color: C.muted, font: "Calibri" })],
      alignment: AlignmentType.CENTER,
      spacing: { before: 400 },
    }),
  ];

  return new Document({
    creator: "VreauDigitalizare",
    title: "Manual de Utilizare - VreauDigitalizare",
    description: "Ghid complet pentru utilizatori si administratori ai platformei VreauDigitalizare",
    styles: {
      default: {
        document: { run: { font: "Calibri", size: 22, color: C.charcoal } },
      },
    },
    sections: [{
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
    }],
  });
}

async function main() {
  console.log("Generating user manual Word document...");
  const doc = buildDoc();
  const buffer = await Packer.toBuffer(doc);
  const outPath = path.join(__dirname, "Manual_Utilizare_VreauDigitalizare.docx");
  fs.writeFileSync(outPath, buffer);
  console.log(`Done! Saved to: ${outPath}`);
}

main().catch(err => { console.error("Error:", err); process.exit(1); });
