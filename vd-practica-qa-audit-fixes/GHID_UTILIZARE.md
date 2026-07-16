# Ghid de Utilizare Complet — Platforma VD.NexusFlow
*Document Oficial de Lansare și Manual de Operare (Frontend & Backend)*

> [!NOTE]
> Acest ghid de utilizare a fost redactat de un Senior Technical Writer și UX Specialist. Documentul servește ca manual oficial de operare pentru platforma **VD.NexusFlow**, detaliind funcționalitățile publice (destinate clienților/vizitatorilor) și cele administrative (destinate echipei de management).

---

## 1. Introducere

### Ce este platforma VD.NexusFlow?
**VD.NexusFlow** este o platformă digitală de ultimă generație concepută pentru evaluarea automată a maturității digitale a Întreprinderilor Mici și Mijlocii (IMM-uri). Platforma integrează chestionare inteligente bazate pe inteligență artificială, un modul de programare a consultanțelor în timp real și un panou CRM/Analytics avansat pentru calificarea și gestionarea lead-urilor de afaceri.

Scopul principal al platformei este de a ajuta companiile să își diagnosticheze vulnerabilitățile operaționale (cum ar fi riscurile de conformitate HR sau procesele manuale ineficiente) și să primească recomandări personalizate generate prin algoritmi AI pentru optimizarea proceselor prin digitalizare.

### Tipurile de Utilizatori
Platforma securizează datele și permisiunile prin patru niveluri de acces distincte:

```mermaid
graph TD
    V[Vizitator Public] -->|Completează Chestionare / Programează Apeluri| Frontend
    subgraph Backend [Panou Administrativ]
        VW[Viewer - Read-Only]
        ED[Editor - Management Conținut]
        AD[Admin - Control Total]
    end
```

1. **Vizitator Public (Client)**: Utilizatorul neautentificat care accesează platforma pentru a citi articole de blog, a explora serviciile, a completa chestionarele de evaluare și a programa apeluri strategice de consultanță.
2. **Administrator (ADMIN)**: Utilizatorul cu drepturi depline de control asupra platformei. Are acces total la setările globale, managementul bazelor de date, cheile API, configurarea echipei, CRM, analytics avansat și editorul de chestionare.
3. **Editor (EDITOR)**: Membru al echipei administrative responsabil cu publicarea articolelor de blog și gestionarea operațională a chestionarelor și a programărilor. Nu poate modifica setările de securitate, conexiunea la baza de date sau echipa.
4. **Viewer (VIEWER)**: Utilizator cu drepturi de vizualizare (read-only) destinat analizării performanței platformei. Are acces doar la Dashboard (Overview), listarea chestionarelor și CRM-ul de Leads (fără drept de editare sau ștergere).

---

## 2. Ghid pentru Interfața Publică (Frontend)

Interfața publică este optimizată din punct de vedere UX pentru a asigura o experiență fluidă, un design modern de tip "glassmorphism", animații subtile și un flux simplu de colectare a datelor.

### 2.1. Pagina Home (Principală)
Pagina principală este primul punct de contact cu utilizatorul și are rolul de a crește încrederea și de a converti vizitatorii în lead-uri.

*   **Secțiunea Hero**: Prezintă un mesaj clar și orientat pe valoare: *"Digitalizare inteligentă centrată pe profitabilitate"*. Subtitlul explică promisiunea platformei: evaluarea maturității digitale în 10 minute și generarea automată a unui plan de reducere a costurilor.
*   **Cardul Interactiv cu Statistici (Real-Time Operations)**: În partea dreaptă a secțiunii Hero, vizitatorii văd un panou dinamic cu starea live a operațiunilor realizate prin digitalizare:
    *   **3.4x ROI Mediu**: Returul investiției estimat pentru clienții platformei.
    *   **42% Timp salvat**: Procentul mediu de ore de lucru automatizate.
    *   **Bara de Progres "Maturitate Digitală"**: Indicator vizual ce arată un scor curent demonstrativ de **82/100 (Avansat)** cu o creștere recentă de **+18.4%**.
*   **Butoanele Principale de Acțiune (CTA)**:
    *   **Începe Evaluarea (Buton Indigo Primar)**: Redirecționează instant utilizatorul către directorul de chestionare publice.
    *   **Serviciile Noastre (Buton Alb Secundar)**: Conduce utilizatorul către pagina de prezentare a soluțiilor tehnice.
*   **Logo Carousel ("Companii care au încredere...")**: O secțiune care rulează logo-urile partenerilor importanți (PioneerSystems, TechNova, GlobalSys, InnovateRO etc.) pentru a valida autoritatea brandului.

---

### 2.2. Pagina Servicii
Această pagina detaliază soluțiile de transformare digitală oferite de companie, grupate în două categorii majore:

1.  **Audit Digital & Chestionare Inteligente**: Serviciul de cartografiere a proceselor curente din companie și identificarea zonelor cu cel mai mare potențial de eficientizare și reducere a costurilor.
2.  **Automatizări Business & Integrări API**: Soluția tehnică de eliminare a erorilor umane și a task-urilor repetitive prin conectarea sistemelor izolate (facturare, vânzări, logistică) într-un flux centralizat.
*   **Elemente Interactive**: Utilizatorul poate face clic pe **Explorează Soluțiile** sau pe **Începe Auto-Evaluarea** pentru a trece la etapa următoare a pâlniei de conversie.

---

### 2.3. Pagina Chestionare (Directorul Public)
Reprezintă nucleul procesului de captare a lead-urilor. Aici sunt listate toate chestionarele active configurate de administratori.

*   **Bara de Căutare**: Permite vizitatorului să introducă cuvinte cheie (de ex. "HR" sau "Audit") pentru a filtra instantaneu listele lungi de evaluări.
*   **Filtrarea pe Categorii**: Butoane rapide de tip toggle (ex: *"Toate Categoriile"*, *"Date"*) pentru o selecție rapidă.
*   **Cardurile de Evaluare (ex: Compliance & HR Risk Management, Digitalizare HR)**:
    *   Fiecare card prezintă titlul, o scurtă descriere a ariei evaluate (de ex. conformitatea cu legislația muncii, SSM, medicina muncii) și timpul estimat de completare (ex: *10 min est.*).
    *   Butonul **Start (cu săgeată dreapta)** pornește imediat fluxul interactiv de completare a chestionarului.
*   **Validarea și Securitatea Datelor (GDPR)**:
    *   În partea dreaptă este afișat permanent cardul de asigurare **Data Privacy & Purpose** care specifică: *"Toate informațiile transmise prin aceste chestionare sunt criptate securizat și procesate conform reglementărilor GDPR"*. Aceasta elimină ezitarea clienților în a lăsa date de contact sensibile.

---

### 2.4. Pagina Blog
Secțiunea editorială unde sunt publicate articolele informative destinate educării pieței privind digitalizarea.

*   **Structura Articolelor**: Fiecare articol este prezentat cu o imagine de copertă reprezentativă, titlu, un scurt fragment (excerpt) și data publicării.
*   **Bara de Căutare a Articolelor**: Permite filtrarea dinamică a blogului după cuvinte cheie din titlu sau conținut.
*   **Secțiunea de Categorii / Tags**: Permite explorarea articolelor pe teme specifice (e.g. #Automatizare, #HR, #Securitate).

---

### 2.5. Pagina Parteneri
Această pagină prezintă rețeaua de colaboratori strategici ai platformei, punând accent pe expertiza științifică și operațională.

*   **Prezentarea Colaboratorilor (ex: HR Lab USV)**: Exemplifică parteneriatul cu consorții academice (cum ar fi echipa coordonată de conf. univ. dr. Carmen Chasovschi de la Universitatea Ștefan cel Mare din Suceava) pentru a oferi credibilitate metodologiei de audit.
*   **Direcții de Cooperare**: Sunt listate clar sub formă de bifă verde punctele de colaborare: consultanță strategică HR, managementul performanței, optimizarea proceselor, recrutare digitalizată etc.
*   **Butonul "Începe evaluarea gratuită"**: Direcționează utilizatorul direct spre începerea chestionarului aferent parteneriatului respectiv.

---

### 2.6. Pagina Programări (Booking)
Dacă utilizatorul dorește să discute rezultatele evaluării sau are nevoie de consultanță personalizată, poate folosi acest calendar interactiv.

*   **Cardul Detalii Apel (Apel de Aliniere Strategică)**: Detaliază ce implică sesiunea: o discuție gratuită de 30 de minute online (via Google Meet sau Zoom) pentru identificarea proceselor automatizabile.
*   **Calendarul Interactiv**:
    *   Utilizatorul alege luna și anul (sunt permise programări doar în limita configurată de administrator, de ex. 30 de zile în avans).
    *   Zilele disponibile sunt evidențiate. Zilele blocate sau din trecut nu pot fi selectate.
    *   La selectarea unei zile valide (ex. 16 Iulie 2026), în partea dreaptă aparece lista de ore libere (ex: 09:00, 10:30, 14:00) calculate în mod dinamic, excluzând orele deja ocupate.
*   **Confirmarea Rezervării**: După alegerea orei și completarea numelui, email-ului și telefonului, se trimite automat un email de confirmare cu link-ul de Google Meet generat instant de platformă.

---

## 3. Ghid pentru Panoul Administrativ (Backend / Admin Panel)

Panoul administrativ este accesat prin ruta `/admin` de către utilizatorii cu roluri permise. Interfața folosește o temă premium de tip dark space sidebar combinată cu un corp central curat și luminos, cu fonturi moderne precum *Space Grotesk* și *Outfit*.

```
+-----------------------------------------------------------------------------------+
|  [Logo] NexusFlow   |  Dashboard Overview                                  [User] |
+---------------------+-------------------------------------------------------------+
|  o Dashboard        |  [ Leads Totale ]   [ Chestionare ]   [ Active ]  [ Recente ] |
|  o Appointments     |        245                12               8           14   |
|  o Questionnaires   |  +--------------------------------------------------------+ |
|  o Content          |  |  Submisii (Grafic Evoluție)                            | |
|  o Leads (CRM)      |  +--------------------------------------------------------+ |
|  o Analytics        |  |  Activitate recentă           |   Top Chestionare      | |
|  o Settings         |  +--------------------------------------------------------+ |
+---------------------+-------------------------------------------------------------+
```

### 3.1. Dashboard (Overview)
Pagina de pornire a administratorului oferă o privire de ansamblu rapidă asupra stării de performanță a platformei în ultimele 7 sau 30 de zile.

*   **Cardurile Statistice Superioare**:
    1.  **Leads Totale**: Numărul total de clienți unici înregistrați (arată și numărul de lead-uri noi din ultimele 30 de zile, de ex: *+14 în 30 zile*).
    2.  **Chestionare**: Numărul total de chestionare create în sistem (precizând câte sunt publicate în mod activ).
    3.  **Chestionare Active**: Numărul de chestionare live pe site în acest moment.
    4.  **Leads Recente**: Activitatea de colectare din ultimele 30 de zile.
*   **Graficul Submisiilor (Area Chart)**: Reprezintă grafic evoluția numărului de lead-uri în timp (7 sau 30 de zile). Folosește un gradient cyan elegant. Trecerea cursorului peste grafic (hover) afișează un tooltip detaliat cu numărul exact de lead-uri din acea zi.
*   **Graficul "Surse Trafic" (Donut Chart)**: Afișează o distribuție procentuală a canalelor prin care au ajuns utilizatorii să completeze chestionarele (Direct, Chestionar, Organic, Referral, Social, Email).
*   **Activitate Recentă**: Listă cronologică a ultimelor acțiuni efectuate pe chestionare (de ex: *"Publicat: Evaluare Digitalizare HR"* cu data exactă).
*   **Top Chestionare**: Un clasament al chestionarelor bazat pe eficiența colectării de lead-uri (ordonat descrescător).

---

### 3.2. Appointments (Programări)
Modulul de administrare a calendarului și a întâlnirilor primite de la clienți.

*   **Tabelul de Programări Primite**:
    *   **Informații client**: Nume, email, telefon și notițe suplimentare atașate de acesta la înregistrare.
    *   **Dată & Oră**: Intervalul orar exact al întâlnirii și link-ul generat automat de Google Meet (activ doar dacă întâlnirea este confirmată).
    *   **Status Meeting**: Semnalizat prin culori: *Confirmat* (verde), *În așteptare* (galben), *Anulat* (roșu) sau *Respins* (gri).
    *   **Acțiuni administrative**:
        *   **Aprobă (Buton Verde)**: Confirmă programarea, trimite un email automat clientului cu detaliile întâlnirii și adaugă link-ul Google Meet.
        *   **Reprogramează**: Deschide o fereastră modală unde administratorul poate alege o nouă dată și oră. Odată trimisă, programarea revine în starea "În așteptare" până la validarea de către client sau sistem.
        *   **Anulează (Butonul "X" Roșu)**: Oprește programarea și trimite o notificare pe email.
*   **Tab-ul Program de Lucru & Setări**:
    *   **Zile Active**: Permite selectarea zilelor săptămânii în care se pot face rezervări (bifa *Luni - Vineri*).
    *   **Intervale Orare**: Permite setarea orelor de start și de sfârșit pentru fiecare zi activă (ex. 09:00 - 17:00).
    *   **Parametri Calendar**: Durata unui slot (ex. 30 min), buffer de siguranță între apeluri (ex. 10 min), perioada minimă de notificare înainte de rezervare (ex. 24 ore) și perioada maximă de rezervare în avans (ex. 30 zile).
    *   **Blochează Zile Speciale**: Modul dedicat pentru adăugarea sărbătorilor legale sau a zilelor de concediu în care calendarul va fi complet închis.
*   **Tab-ul Statistici & Rapoarte**:
    *   Afișează KPI-uri rapide de volum (Total solicitări, În așteptare, Confirmate, Anulate) și un grafic de tip Bar Chart cu distribuția solicitărilor în ultimele 14 zile.

---

### 3.3. Questionnaires (Chestionare)
Secțiunea de management structural al chestionarelor de evaluare.

*   **Tabelul de Gestiune**:
    Afișează lista tuturor chestionarelor cu detalii despre Slug, Categorie, Timp Estimat, Autor (Owner), Număr de Întrebări și Număr de Lead-uri atrase.
*   **Fereastra Modală Creare / Editare**:
    Permite modificarea titlului, descrierii, categoriei și timpului de completare.
    > [!IMPORTANT]
    > **Managementul Accesului (Access Management)**: Doar utilizatorii cu rolul **ADMIN** pot seta ce roluri secundare (ex. Editor, Viewer) sau ce utilizatori specifici din echipă au dreptul să vadă și să editeze acel chestionar și lead-urile sale. De asemenea, se poate transfera dreptul de proprietate (Owner) către un alt membru al echipei.
*   **Questionnaire Builder (Editorul Interactiv)**:
    Accesat prin clic pe chestionar, acesta oferă un mediu de dezvoltare avansat:
    *   **11 Tipuri de Întrebări**: Text scurt, Text lung, Alegere unică, Alegere multiplă, Dropdown, Rating (1-5), Da / Nu, Numeric, Email, Telefon, Dată.
    *   **Radar Chart Scoring**: Pentru întrebările cu opțiuni (Single/Multiple Choice, Dropdown), administratorul poate asocia un **Scor (punctaj)** fiecărei opțiuni și o **Categorie Radar Chart** (ex. *Recrutare*, *Infrastructură IT*). Acest sistem stă la baza generării graficului de maturitate digitală afișat clienților în raportul final.
    *   **Validări**: Configurare reguli stricte (câmp obligatoriu, lungime minimă/maximă a textului sau limite min/max pentru cifre).
    *   **AI Assistant Sidebar**: Un asistent inteligent integrat în sidebar-ul editorului care ajută administratorul să scrie întrebări relevante pe o anumită temă în mod automat.

---

### 3.4. Content (Blog Manager)
O consolă de tip CMS (Content Management System) dedicată articolelor de blog.

*   **Consola Centrală**:
    Afișează lista ciornelor (drafts) și a articolelor publicate. Permite căutarea rapidă și afișează data publicării.
*   **Import Document Word (.docx)**:
    Permite încărcarea unui fișier Word direct de pe computerul administratorului, extrăgând automat textul și formatarea HTML în editor.
*   **Editorul Tiptap Rich Text**:
    Un editor vizual avansat pentru redactarea conținutului.
*   **Bara Laterală Setări (SEO & Metadata)**:
    *   **Meta Title & Description**: Configurare manuală sau generare automată cu AI pentru optimizarea SEO.
    *   **Imagine de Copertă (Cover)**: Încărcare rapidă prin drag-and-drop sau selector de fișiere cu previzualizare instantă.
    *   **URL Slug & Tag-uri**: Definirea căii de acces (URL) și a etichetelor tematice.
*   **Autosave**: Modulul salvează automat ciornele la fiecare 3 secunde de inactivitate a utilizatorului în editor pentru a preveni pierderea progresului.

---

### 3.5. CRM Leads (Managementul Clienților)
Modulul central de management al relației cu clienții colectați prin chestionare.

*   **Tabelul Principal (Lead Grid)**:
    Afișează datele de contact ale clienților, compania, scorul general de maturitate digitală, data înregistrării și statusul curent de calificare (Nou, Contactat, În discuție, Ofertă trimisă, Client câștigat, Pierdut).
*   **Filtrare Avansată & Export**:
    Administratorii pot filtra baza de date după status, chestionarul de proveniență, perioada calendaristică și temperatura lead-ului (Hot, Warm, Cold). Butonul **Export CSV** permite descărcarea setului de date filtrat sau complet pentru utilizare în Excel sau alte sisteme ERP/CRM externe.
*   **AI Collective Insights**:
    Un panou lateral care analizează setul de date selectat și oferă statistici agregate, cum ar fi procentul de lead-uri catalogate ca "Hot" (scor >=70%), procentul de companii care încă depind de procese manuale (ex: Excel) și volumul celor care necesită automatizări urgente.
*   **Slide-over-ul de Detalii Lead (Fila de Client)**:
    Făcând clic pe un rând, se deschide un panou lateral extrem de complet cu 4 file (tab-uri):
    1.  **General**: Detalii complete ale companiei (industrie, dimensiune, rolul respondentului), sursa de trafic și proprietarul din echipă responsabil cu oportunitatea.
    2.  **Răspunsuri**: Listarea completă a întrebărilor din chestionar și a răspunsurilor date de client. Răspunsurile sunt formatate vizual inteligent (de ex. rating-ul este reprezentat prin stele galbene, opțiunile bifate ca insule colorate, iar răspunsurile Da/Nu cu etichete verzi/roșii).
    3.  **AI Insights**: Raportul individual de evaluare. Acesta conține scorul general, nivelul de digitalizare calculat, o analiză calitativă a contextului afacerii realizată prin modelul AI și o listă numerotată de acțiuni concrete recomandate pentru acea companie.
    4.  **Timeline & Notițe Internă**:
        *   **Timeline**: Un istoric de audit complet, afișat pe o linie temporală verticală, care înregistrează automat acțiuni precum crearea lead-ului, schimbările de status și comentariile adăugate, menționând utilizatorul care le-a efectuat.
        *   **Notițe Interne**: Câmp de text în care membrii echipei pot adăuga comentarii interne (de ex. *"Sunat client, stabilit întâlnire joi"*), care vor fi stocate în timeline-ul clientului.

---

### 3.6. Analytics (Statistici Avansate)
O consolă de analiză complexă a eficienței platformei.

*   **Executive Summary KPIs**:
    *   **Total Leads**: Baza totală de clienți.
    *   **Rată Conversie (Conversion Rate)**: Procentul de vizitatori unici care finalizează un chestionar și devin lead-uri.
    *   **Chestionare Active**: Numărul chestionarelor live.
    *   **Leads/Chestionar**: Media de clienți aduși de fiecare chestionar activ.
*   **Grafic de Creștere (Lead Growth)**: Un grafic de arie care reflectă volumul de lead-uri acumulate pe parcursul a 30 de zile, 90 de zile sau 1 an.
*   **Conversion Funnel**:
    Reprezintă vizual pierderile de utilizatori în etapele cheie ale interacțiunii cu platforma:
    $$\text{Vizitatori Unici} \xrightarrow{-\% \text{ Drop-off}} \text{Începere Chestionar} \xrightarrow{-\% \text{ Drop-off}} \text{Finalizare} \xrightarrow{-\% \text{ Drop-off}} \text{Conversie Lead}$$
    Ajutat la identificarea întrebărilor blocate sau a paginilor cu rate de respingere mari.
*   **Heatmap de Activitate (Activitate pe Zile)**:
    O bară de intensitate coloristică ce arată în care zile ale săptămânii sunt cei mai activi utilizatorii pe platformă.
*   **Performanța Chestionarelor**:
    Tabel comparativ detaliat cu numărul de întrebări, numărul de lead-uri atrase și rata de conversie specifică fiecărui chestionar.
*   **Surse Trafic & Evoluție Lunară**:
    Oferă date consolidate pe canale de marketing și progresul istoric lună de lună prin grafice cu bare tridimensionale.

---

### 3.7. Settings (Setări Globale)
Panoul de configurare a infrastructurii și a securității aplicației. Accesibil în totalitate doar utilizatorilor cu rol de **ADMIN**.

*   **General**: Setările de profil ale administratorului (nume, prenume, avatar, email) și setările generale de brand ale companiei.
*   **Security**: Schimbarea parolelor administrative, autentificarea în doi pași (2FA) și monitorizarea sesiunilor active.
*   **Team**: Gestiunea membrilor echipei administrative (Adăugare utilizatori noi, editarea rolurilor: Admin, Editor, Viewer și setarea statusului de activitate).
*   **Database**: Panou tehnic ce arată conexiunea activă cu baza de date Prisma, numărul de tabele și opțiuni rapide de curățare a datelor sau backup.
*   **API**: Gestionarea cheilor API secrete utilizate pentru integrările cu terțe servicii (cum ar fi furnizorul de trimitere email Resend, platforma AI sau procesatorul de plăți Stripe).

---

## 4. Concluzii și Suport

Platforma **VD.NexusFlow** reprezintă o punte modernă și optimizată între vizitatorii curioși și serviciile de consultanță digitală oferite de companie. Prin automatizarea procesului de audit digital (folosind chestionare inteligente și generare automată de recomandări prin AI), platforma reduce timpul de calificare a unui lead de la câteva ore la doar câteva secunde. 

Acest ghid oferă echilibrul ideal între înțelegerea experienței clientului final și gestionarea tehnică a sistemului de management de către echipa administrativă, asigurând o lansare stabilă și un management operațional fără sincope.
