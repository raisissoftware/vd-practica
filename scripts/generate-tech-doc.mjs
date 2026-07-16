/**
 * Generates the TECHNICAL DOCUMENTATION (Documentație tehnică) Word document
 * for the VreauDigitalizare platform — focused on the technologies used and
 * how the system is built. Same design as the user guide.
 * Run with: node scripts/generate-tech-doc.mjs
 */
import {
  H1, H2, P, BULLET, CODE, TECH, figure, spacer, pageBreak, cover, buildDoc, writeDoc,
} from "./doc-common.mjs";

const children = [];

// Cover + Cuprins
children.push(...cover("Documentație tehnică", "Tehnologii, arhitectură și infrastructură"));

// 1. Introducere
children.push(
  H1("1. Introducere"),
  P("Acest document descrie tehnologiile și arhitectura care stau la baza platformei VreauDigitalizare. Este destinat unui public tehnic — dezvoltatori, evaluatori și persoane interesate de modul în care este construită aplicația. Pentru instrucțiuni de utilizare a site-ului, consultă documentul separat „Ghid de utilizare”."),
  P("VreauDigitalizare este o aplicație web full-stack, construită integral în ecosistemul JavaScript/TypeScript, cu o bază de date relațională PostgreSQL rulată în container Docker. Aplicația combină, într-un singur proiect, atât interfața (frontend), cât și logica de server (backend), folosind cadrul de lucru Next.js."),
  ...figure("01-home-hero.png", "Figura 1 — Interfața platformei, construită cu Next.js, React și Tailwind CSS."),
  pageBreak(),
);

// 2. Stack tehnologic
children.push(
  H1("2. Stack tehnologic"),
  P("Platforma folosește un stack modern, orientat spre performanță și scalabilitate. Mai jos este explicată fiecare tehnologie principală și rolul ei în proiect."),

  H2("2.1 Frontend"),
  TECH("Next.js 14 (App Router)", "cadrul principal al aplicației"),
  P("Next.js este un framework construit peste React, care oferă randare pe server (SSR), generare de pagini statice, rutare bazată pe structura de fișiere și un sistem de rute API integrat. Proiectul folosește App Router — modelul modern de organizare din Next.js — care permite componente de server, încărcare progresivă și fișiere dedicate pentru stări de încărcare (loading) și erori."),
  TECH("React 18", "biblioteca de interfață"),
  P("React este biblioteca pe care se bazează întreaga interfață, organizată în componente reutilizabile. Versiunea 18 aduce randare concurentă și componente de server, folosite din plin de Next.js."),
  TECH("TypeScript", "tipizare statică"),
  P("Întregul cod este scris în TypeScript, o extensie a JavaScript care adaugă tipuri statice. Acest lucru reduce erorile la runtime și îmbunătățește experiența de dezvoltare prin autocompletare și verificări la compilare."),
  TECH("Tailwind CSS + shadcn/ui", "stilizare și componente"),
  P("Interfața este stilizată cu Tailwind CSS, un framework de tip utility-first care permite construirea rapidă a design-ului direct în markup. Componentele vizuale (butoane, dialoguri, formulare) provin din shadcn/ui, construite peste primitivele accesibile Radix UI. Sistemul de culori al platformei este centrat pe un accent violet electric, cu gradienturi violet–fuchsia–cyan."),
  TECH("Framer Motion, Recharts, Lenis", "animații și vizualizări"),
  P("Framer Motion asigură animațiile și micro-interacțiunile (tranziții, efecte la scroll). Recharts generează graficul radar din raportul de maturitate. Lenis oferă un scroll fluid, „smooth”, pe tot site-ul."),

  H2("2.2 Backend"),
  TECH("Next.js API Routes", "logica de server"),
  P("Backend-ul aplicației este implementat cu ajutorul rutelor API din Next.js (server-side), nu cu un server separat. Aici se află logica de business: calculul scorului de maturitate, validarea datelor, gestionarea regulilor condiționale din chestionare și logarea evenimentelor de analiză. Această abordare full-stack păstrează frontend-ul și backend-ul în același proiect, simplificând dezvoltarea și implementarea."),
  P("Notă privind NestJS: platforma VreauDigitalizare nu folosește NestJS. Logica de server este acoperită integral de rutele API Next.js. NestJS ar fi o alternativă posibilă doar dacă backend-ul ar fi extras într-un serviciu independent, ceea ce nu este cazul în arhitectura actuală. Am menționat acest lucru pentru claritate, întrucât cele două tehnologii sunt uneori confundate."),
  TECH("Prisma ORM", "accesul la baza de date"),
  P("Prisma este ORM-ul (Object-Relational Mapping) prin care aplicația comunică cu baza de date. Schema este definită declarativ, iar Prisma generează un client tipizat pentru interogări sigure. Sincronizarea schemei cu baza de date se face cu comanda:"),
  CODE("npx prisma db push"),
  TECH("Zod", "validarea datelor"),
  P("Zod este folosit pentru validarea datelor primite de la utilizatori (de exemplu, formularele de contact și răspunsurile la chestionare), garantând că informațiile respectă structura așteptată înainte de a fi procesate sau salvate."),
  TECH("NextAuth.js (Auth.js)", "autentificare"),
  P("Autentificarea administratorilor este gestionată de NextAuth.js, cu sesiuni de tip JWT și control de acces pe roluri (RBAC). Parolele sunt stocate sub formă de hash, iar zonele protejate sunt accesibile doar utilizatorilor autorizați."),

  H2("2.3 Bază de date"),
  TECH("PostgreSQL 16", "baza de date relațională"),
  P("Datele platformei sunt persistate într-o bază de date PostgreSQL, o soluție relațională robustă și larg utilizată. Modelele principale includ: Chestionare, Întrebări, Grupuri de reguli condiționale, Condiții, Lead-uri, Răspunsuri, Evenimente de analiză, Utilizatori, Articole și Programări. În mediul de dezvoltare, PostgreSQL rulează într-un container Docker (detaliat în capitolul 4)."),

  H2("2.4 Inteligență artificială"),
  TECH("Google Gemini (prin AI SDK)", "recomandări personalizate"),
  P("Pentru generarea recomandărilor, platforma integrează modelul Google Gemini prin intermediul AI SDK. Sistemul funcționează în două moduri: un motor local (fără costuri, bazat pe categoriile cu scor scăzut) și un mod avansat, care apelează Gemini pentru recomandări complet personalizate. Modul AI se activează automat dacă este configurată o cheie API în variabilele de mediu; în lipsa ei, se folosește motorul local."),

  H2("2.5 Conținut, email și monitorizare"),
  TECH("Tiptap", "editor de conținut"),
  P("Editorul de articole din panoul de administrare este construit cu Tiptap, un editor WYSIWYG extensibil (text formatat, imagini, aliniere, YouTube)."),
  TECH("Contentlayer", "documentație și conținut static"),
  P("Contentlayer transformă fișiere de conținut (Markdown/MDX) în date tipizate, folosite pentru paginile de documentație și blog."),
  TECH("Resend", "trimiterea de email-uri"),
  P("Resend este serviciul folosit pentru notificări prin email, cu șabloane construite cu React Email."),
  TECH("Sentry & Vercel Analytics", "monitorizare și statistici"),
  P("Sentry captează erorile din producție pentru diagnosticare rapidă, iar Vercel Analytics oferă statistici despre traficul și performanța site-ului."),
  pageBreak(),
);

// 3. Arhitectura aplicatiei
children.push(
  H1("3. Arhitectura aplicației"),
  P("Aplicația urmează arhitectura Next.js App Router, cu o separare clară între zonele publice, autentificare, panoul protejat de administrare și rutele API."),
  BULLET("Zona publică (marketing)", "pagina principală, servicii, chestionare, blog și contact — optimizate pentru vizitatori și pentru generarea de lead-uri."),
  BULLET("Zona de autentificare", "pagina de login pentru administratori."),
  BULLET("Zona protejată (admin)", "dashboard, constructor de chestionare, gestionarea articolelor, lead-urilor, analiză de tip funnel și setări."),
  BULLET("Rutele API", "endpointuri pentru trimiterea răspunsurilor, calculul scorului, gestionarea regulilor condiționale și logarea evenimentelor de analiză."),
  H2("Motorul de scoring"),
  P("Pentru chestionarele cu grafic radar, fiecare întrebare este asociată unei dimensiuni (categorie) și unei valori. Răspunsurile sunt convertite pe o scală de la 1 la 5, mediate pe categorie și normalizate la un procent. Media tuturor categoriilor determină scorul general și nivelul de maturitate, iar categoriile sub un anumit prag generează automat recomandări de îmbunătățire."),
  H2("Securitate"),
  BULLET("Sesiuni JWT", "gestionate de NextAuth, cu expirare controlată."),
  BULLET("Control pe roluri (RBAC)", "accesul la panoul de administrare este restricționat."),
  BULLET("Validare cu Zod", "toate datele de intrare sunt validate pe server."),
  BULLET("Protecții suplimentare", "hashing de parole și protecție împotriva completărilor duplicate ale chestionarelor."),
  pageBreak(),
);

// 4. Docker
children.push(
  H1("4. Containerizare cu Docker"),
  P("Docker este folosit pentru a rula serviciile de infrastructură ale aplicației într-un mod izolat și reproductibil. În loc să instaleze manual PostgreSQL pe calculator, dezvoltatorul pornește un container cu o singură comandă, obținând întotdeauna aceeași configurație."),
  H2("4.1 Ce este Docker"),
  P("Docker este o platformă de containerizare: împachetează o aplicație și toate dependențele ei într-un „container” izolat, care rulează identic pe orice calculator. Astfel se elimină problema clasică „la mine funcționează”. Configurația serviciilor este descrisă declarativ într-un fișier docker-compose.yml."),
  H2("4.2 Serviciile definite"),
  P("Proiectul folosește docker-compose pentru a orchestra două servicii:"),
  BULLET("postgres", "baza de date PostgreSQL 16 (imagine Alpine, ușoară). Expune portul 5432, are un volum persistent pentru date și o verificare de sănătate (healthcheck) care confirmă că baza de date este pregătită."),
  BULLET("pgadmin", "o interfață web (pgAdmin 4) pentru administrarea vizuală a bazei de date, disponibilă pe portul 5050. Pornește doar după ce containerul postgres este sănătos."),
  P("Ambele servicii comunică printr-o rețea Docker dedicată, iar datele lor sunt păstrate în volume separate, astfel încât informațiile nu se pierd între reporniri."),
  H2("4.3 Comenzi utile"),
  P("Pornirea bazei de date în fundal:"),
  CODE("docker compose up -d postgres"),
  P("Pornirea tuturor serviciilor (inclusiv pgAdmin):"),
  CODE("docker compose up -d"),
  P("Oprirea serviciilor (datele rămân salvate în volume):"),
  CODE("docker compose down"),
  P("Verificarea faptului că baza de date acceptă conexiuni:"),
  CODE("docker exec vd-practica-postgres pg_isready -U postgres"),
  pageBreak(),
);

// 5. Rularea locala
children.push(
  H1("5. Rularea aplicației local"),
  P("Pașii de mai jos permit rularea completă a platformei pe un calculator de dezvoltare."),
  P("1. Pornește Docker Desktop și ridică baza de date PostgreSQL:"),
  CODE("docker compose up -d postgres"),
  P("2. Instalează dependențele proiectului. Proiectul are un conflict cunoscut de dependențe (Tiptap), așa că instalarea se face cu:"),
  CODE("npm install --legacy-peer-deps"),
  P("3. Sincronizează schema bazei de date și generează clientul Prisma:"),
  CODE("npx prisma db push"),
  P("4. Pornește serverul de dezvoltare:"),
  CODE("npm run dev"),
  P("Aplicația devine disponibilă la adresa http://localhost:3000. Prima compilare durează mai mult, deoarece include generarea conținutului cu Contentlayer; compilările ulterioare sunt rapide."),
  H2("Variabile de mediu"),
  P("Configurarea sensibilă este păstrată în fișierul .env și include: adresa bazei de date (DATABASE_URL), secretul de autentificare (AUTH_SECRET), adresa publică a aplicației (NEXT_PUBLIC_APP_URL) și, opțional, cheia pentru recomandările AI (GOOGLE_GENERATIVE_AI_API_KEY / GEMINI_API_KEY)."),
  spacer(),
  H1("Concluzie"),
  P("VreauDigitalizare este construită pe o fundație tehnică modernă și coerentă: Next.js și React pentru interfață și logica de server, PostgreSQL cu Prisma pentru date, Docker pentru infrastructură, NextAuth pentru securitate și integrare AI cu Google Gemini. Această combinație asigură performanță, securitate și o dezvoltare rapidă a noilor funcționalități, poziționând platforma ca un instrument solid și extensibil."),
);

const doc = buildDoc({
  title: "Documentație tehnică VreauDigitalizare",
  description: "Documentație tehnică a platformei VreauDigitalizare",
  headerText: "VreauDigitalizare — Documentație tehnică",
  children,
});

await writeDoc(doc, "Documentatie-Tehnica-VreauDigitalizare.docx");
