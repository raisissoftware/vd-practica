# Documentație Tehnică - Platforma VreauDigitalizare.eu

Această documentație se adresează echipei de dezvoltare, administratorilor de infrastructură și auditorilor tehnici ai platformei **VreauDigitalizare**. Ea descrie în detaliu arhitectura software, tehnologiile utilizate, structura bazei de date și funcționalitățile cheie de securitate și AI.

---

## 1. Arhitectură Generală și Stack-ul Tehnologic

Platforma este concepută ca o aplicație full-stack monolitică modernă, structurată pe baza framework-ului **Next.js 14**.

### 1.1 Stack-ul Tehnic
*   **Frontend**: React 18, Next.js 14 (App Router), TypeScript pentru un control strict al tipurilor.
*   **Backend**: API Routes nativi Next.js (Rute de tip `route.ts`).
*   **Styling & UI**: Tailwind CSS pentru design modular și utilitar, împreună cu componente accesibile **Shadcn/UI** (bazate pe Radix Primitives).
*   **Bază de Date**: PostgreSQL, administrat prin **Prisma ORM** (Client & Migrations).
*   **Autentificare și Autorizare**: **NextAuth.js v5 (Beta)**, oferind sesiuni JWT securizate.
*   **Integrare AI**: SDK-ul oficial Google Generative AI (`@ai-sdk/google` + `ai`) utilizat pentru interacțiunea cu modelul **Gemini 1.5 Flash**.
*   **Serviciu de Email**: **Resend** (utilizat prin biblioteca `@react-email/components` pentru formatarea email-urilor tranzacționale).
*   **Editor Text CMS**: **TipTap Editor** integrat, suportând formatare avansată și conversie din documente Word (.docx) folosind parser-ul `mammoth`.

---

## 2. Structura Proiectului

```
vd-practica/
├── actions/               # Server Actions Next.js (ex. update profil, stripe billing)
├── app/                   # Structura de pagini Next.js (App Router)
│   ├── (auth)/            # Autentificare și înregistrare
│   ├── (docs)/            # Pagini pentru ghiduri și documentații din fișiere MDX
│   ├── (marketing)/       # Rute publice de prezentare, servicii și contact
│   ├── (protected)/       # Rute ce necesită autentificare generică (ex: setări utilizator)
│   ├── admin/             # Panoul de administrare principal (Dashboard, Leads, Blog, etc.)
│   └── api/               # API-uri REST de comunicare client-server și webhook-uri
├── components/            # Componente reutilizabile React
│   ├── admin/             # Componente specifice panoului de administrare (ex. Tiptap)
│   ├── sections/          # Secțiuni vizuale pentru zona publică
│   └── shared/            # Componente generice (butoane, avatare, logo-uri)
├── config/                # Fișiere statice de configurare (meniuri, site config, etc.)
├── content/               # Fișiere MDX pentru blog și ghiduri statice (Contentlayer)
├── hooks/                 # React Hooks personalizate (ex. management sesiune)
├── lib/                   # Utilitare reutilizabile, conexiunea la bază de date și logică complexă
│   ├── booking/           # Generator de sloturi libere pentru calendar
│   ├── conditional-logic/ # Motorul de evaluare a întrebărilor condiționale
│   ├── db.ts              # Instanțierea clientului Prisma
│   └── email.ts           # Trimiterea email-urilor cu Resend
├── prisma/                # Schema Prisma și definițiile tabelelor
├── styles/                # Stiluri globale CSS
└── types/                 # Definiții de tipuri TypeScript globale
```

---

## 3. Schema Bazei de Date și Relații

Baza de date este stocată în PostgreSQL. Schema Prisma (`prisma/schema.prisma`) conține următoarele structuri esențiale:

### 3.1 Modele de Autentificare și Utilizatori
*   **User**: Stochează profilul utilizatorilor, parola criptată (bcrypt), starea securității (2FA activat), compania, fusul orar, limba preferată și rolul (`UserRole: ADMIN, EDITOR, VIEWER`).
*   **Account / Session**: Modele native folosite de NextAuth pentru a gestiona conectările externe (OAuth) și sesiunile active.
*   **TrustedDevice**: Salvează amprenta browserului (`userAgent`), hash-ul token-ului de încredere și data de expirare, utilizate pentru a ocoli cerința 2FA pe dispozitivele aprobate de utilizator.
*   **SecurityLog**: Stochează activitățile critice ale utilizatorului (`event` precum login eșuat, schimbare parolă) alături de IP, browser (`userAgent`) și starea (`SUCCESS`, `FAILED`, `WARNING`).

### 3.2 Modele pentru Chestionare (Questionnaire Engine)
*   **Questionnaire**: Reprezintă un chestionar definit. Conține un `slug` unic, titlu, descriere, status (`DRAFT`, `PUBLISHED`, `ARCHIVED`), categorie și reguli de interpretare a scorului (`resultInterpretations` în format JSON).
*   **Question**: Întrebare individuală din chestionar. Conține `type` (TEXT, SINGLE_CHOICE, MULTIPLE_CHOICE, RATING), ordinea de afișare (`order`) și opțiunile de răspuns (`options` în format JSON).
*   **QuestionRuleGroup** și **QuestionCondition**: Gestionează logica condițională. Un grup de reguli are un operator logic (`AND`, `OR`). Condiția definește întrebarea sursă, operatorul de comparare (ex: egal cu, conține) și valoarea țintă.
*   **Lead**: Datele de contact colectate de la respondenți (nume, email, telefon) alături de scorul general calculat, raportul AI stocat în format JSON (`aiReport`) și statusul lead-ului în pipeline-ul de vânzări.
*   **ResponseAnswer**: Stochează răspunsul dat de un anumit lead la o anumit întrebare.

### 3.3 Modele pentru Programări (Appointments)
*   **CalendarSettings**: Parametrii globali ai utilizatorului pentru calendar: durata unui slot, buffer-ul de timp, preavizul de rezervare și orizontul maxim de rezervare.
*   **Availability**: Programul săptămânal recurent al administratorului. Mapat pe zile ale săptămânii (`dayOfWeek` de la 0 la 6), cu intervale de tip `startTime` și `endTime` (format HH:MM).
*   **BlockedDate**: Zile specifice în care calendarul este complet închis (concedii, sărbători).
*   **Appointment**: Înregistrările rezervărilor clienților, conținând intervalul orar exact (`startTime`, `endTime`), datele clientului, statusul (`PENDING`, `APPROVED`, `REJECTED`, `CANCELLED`) și link-uri aferente (Zoom, Meet). De asemenea, include câmpurile `aiPreparation` și `aiSummary` în format text.

### 3.4 Modele de Blog și Conținut
*   **Post**: Articolele de blog create în CMS. Conțin titlu, slug unic, conținut în format text/HTML, imagine, starea de publicare (`published`), vizualizări, timp de citire, tag-uri și relația cu autorul și categoria.
*   **Category**: Categoriile de organizare a articolelor de blog.

---

## 4. Sistemul de Autentificare și Securitate

### 4.1 NextAuth.js Integration
Platforma utilizează NextAuth.js v5 configurat în [auth.ts](file:///c:/Users/Claudiu/Documents/vd-practica-master/vd-practica-master/auth.ts) și [auth.config.ts](file:///c:/Users/Claudiu/Documents/vd-practica-master/vd-practica-master/auth.config.ts). Acesta controlează logarea prin Credentials Provider, generând token-uri JWT semate și stocând rolul utilizatorului în sesiune.

### 4.2 Protecția Rutelor și Rolurilor (RBAC)
Middleware-ul din [middleware.ts](file:///c:/Users/Claudiu/Documents/vd-practica-master/vd-practica-master/middleware.ts) interceptează toate cererile către `/admin` și `/dashboard`. 
În plus, componentele din interiorul panoului verifică rolul utilizatorului la nivel de interfață și API:
*   Utilizatorii cu rol de **VIEWER** au interzise acțiunile de scriere (POST, PUT, DELETE) pe rutele de API administrativ, fiindu-le restricționate butoanele de salvare/ștergere din panou.
*   Editorul nu are acces la `/admin/settings` sau la rutele de administrare a echipei.

### 4.3 Logica Autentificării cu Doi Factori (2FA)
Dacă utilizatorul are `twoFactorEnabled: true` în baza de date, fluxul de autentificare blochează generarea sesiunii finale până când utilizatorul nu trimite codul corect prin formularul 2FA de pe ecran. Token-urile generate sunt temporare, iar starea de login complet se validează abia după verificarea semnăturii codului OTP (One-Time Password).

---

## 5. Logica Internă a Modulelor Cheie

### 5.1 Motorul de Întrebări Condiționale (Conditional Logic Engine)
Evaluarea regulilor logice se face pe client (pentru afișare/ascundere dinamică în formulare) și se validează pe server la salvare.
Logica este gestionată în [lib/conditional-logic/evaluator.ts](file:///c:/Users/Claudiu/Documents/vd-practica-master/vd-practica-master/lib/conditional-logic/evaluator.ts):
1.  Pentru o întrebare țintă, se preiau toate grupurile de reguli (`QuestionRuleGroup`).
2.  Pentru fiecare grup, se evaluează condițiile individuale (`QuestionCondition`) comparând răspunsul curent dat la o întrebare anterioară cu valoarea salvată în regulă.
3.  Grupurile se evaluează între ele conform operatorului logic (`AND`/`OR`) returnând o stare booleană (`true` pentru a arăta întrebarea, `false` pentru a o menține ascunsă).

### 5.2 Sistemul de Calcul al Sloturilor Libere (Booking Engine)
Când un client dorește să facă o programare, aplicația apelează `/api/booking/available-slots` care folosește utilitarul din [lib/booking/slot-generator.ts](file:///c:/Users/Claudiu/Documents/vd-practica-master/vd-practica-master/lib/booking/slot-generator.ts):
1.  Verifică dacă data selectată nu se află în tabela `BlockedDate` a utilizatorului.
2.  Citește disponibilitatea recurentă (`Availability`) pentru acea zi a săptămânii (ex. Luni 09:00-17:00).
3.  Împarte ziua în intervale egale cu durata definită în `CalendarSettings` (ex: 30 de minute).
4.  Pentru fiecare slot generat, verifică dacă se suprapune cu programări existente (`Appointment`) având statusul `APPROVED` sau `PENDING`.
5.  Adaugă buffer-ul de timp configurat după fiecare întâlnire programată pentru a asigura o pauză de siguranță, eliminând sloturile care s-ar suprapune cu acest buffer.

### 5.3 Integrarea Gemini AI (Asistentul AI)
Aplicația utilizează SDK-ul Vercel AI pentru a interacționa cu modelul `gemini-1.5-flash` prin intermediul API-urilor securizate din `/api/admin/ai`:
*   **Generare Chestionare**: Rutele acceptă un prompt de la administrator și folosesc funcția `generateObject` de la Vercel AI, forțând modelul AI să returneze o structură JSON validă ce respectă schema Zod definită pentru întrebări (text în limba română, opțiuni de răspuns, tipuri de date acceptate).
*   **Generarea de Rapoarte pe Lead**: Când un lead trimite un chestionar HR în `/api/evaluare-hr/route.ts`, serverul analizează punctele slabe conform algoritmului de scorare și generează un raport complet în mod programatic, salvându-l ca JSON direct în coloana `hrScoreReport` a lead-ului.

---

## 6. Ghid de Instalare Locală și Dezvoltare

### 6.1 Variabile de Mediu Căutate (`.env.local`)
Creați un fișier `.env.local` în rădăcina proiectului cu următoarele chei:
```env
# Bază de date PostgreSQL
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/vd_practica?schema=public"

# Configurare Sesiuni Autentificare (NextAuth)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="un-secret-generat-aleatoriu-pe-32-de-caractere"

# Servicii Externe
GEMINI_API_KEY="cheia-ta-gemini-generativa"
RESEND_API_KEY="cheia-resend-pentru-trimitere-email"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 6.2 Rularea Bazei de Date (Docker Compose)
Dacă aveți Docker instalat, puteți porni baza de date PostgreSQL locală rulând:
```bash
docker-compose up -d
```
Aceasta va porni:
1.  Baza de date PostgreSQL pe portul implicit `5432`.
2.  Interfața de administrare PgAdmin la adresa `http://localhost:5050` (Email: `admin@example.com`, Parolă: `admin`).

### 6.3 Inițializarea Schemei și Pornirea Aplicației
După ce baza de date rulează și variabilele de mediu sunt setate:
1.  Instalați dependențele proiectului:
    ```bash
    npm install
    ```
2.  Generați clientul Prisma și rulați migrațiile bazei de date:
    ```bash
    npx prisma migrate dev
    ```
3.  Porniți serverul de dezvoltare Next.js:
    ```bash
    npm run dev
    ```
    Aplicația va fi accesibilă la adresa `http://localhost:3000`.

---

## 7. Ghid de Deployment

### 7.1 Dockerizarea Aplicației în Producție
Aplicația include un fișier `docker-compose.yml` complet pentru deployment direct în medii de tip staging sau producție.
Pentru a porni întregul stack de producție:
```bash
docker-compose -f docker-compose.yml up --build -d
```
Asigurați-vă că fișierul `.env` din serverul de producție conține parole sigure și URL-uri corecte, aliniate la domeniul de producție al platformei.
