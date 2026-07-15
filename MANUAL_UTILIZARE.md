# Manual de Utilizare - Platforma VreauDigitalizare.eu

Acest manual de utilizare oferă o prezentare detaliată a funcționalităților platformei **VreauDigitalizare**, fiind destinat atât vizitatorilor site-ului, cât și utilizatorilor cu roluri administrative (Administratori, Editori, Vieweri).

---

## 1. Introducere

**vreaudigitalizare.eu** este o platformă SaaS modernă dedicată digitalizării afacerilor. Aceasta oferă servicii de analiză a maturității digitale, atragere de lead-uri, programări online pentru consultanță și publicarea de conținut de specialitate (blog, ghiduri).

---

## 2. Zona Publică (Site-ul de Prezentare)

Zona publică este optimizată SEO și oferă o experiență interactivă clienților potențiali.

### 2.1 Navigarea Principală
Utilizatorii pot accesa următoarele secțiuni din meniu:
*   **Acasă**: Prezentarea succintă a propunerii de valoare a platformei.
*   **Servicii**: Detalierea serviciilor oferite pentru transformarea digitală a companiilor.
*   **Despre noi**: Istoric, misiune și echipa din spatele proiectului.
*   **Portofoliu și Studii de caz**: Exemple practice de digitalizare realizate.
*   **Blog și Ghiduri**: Articole informative scrise de experți.
*   **Contact**: Formular de contact și detalii de localizare.

### 2.2 Chestionarul Public de Maturitate Digitală
Aceasta este principala metodă de captare a lead-urilor:
1.  **Accesare**: Utilizatorul intră pe pagina de chestionar din meniu sau prin butoanele de apel la acțiune (*CTA*).
2.  **Completare**: Chestionarul conține întrebări structurate pe diferite dimensiuni tehnologice (Infrastructură, Procese, Competențe, etc.). Acestea pot fi sub formă de text, alegeri unice, alegeri multiple sau evaluări cu stele (Rating).
3.  **Logică Condițională**: În funcție de răspunsurile oferite, chestionarul poate afișa sau ascunde dinamic anumite întrebări, asigurând o experiență personalizată.
4.  **Generarea Rezultatelor**: La final, utilizatorul își introduce datele de contact (Nume, Email, Telefon). Platforma calculează un scor procentual (0-100%) și afișează:
    *   **Nivelul de maturitate** (ex: Începător, Intermediar, Avansat).
    *   **O interpretare personalizată** bazată pe răspunsuri.
    *   **Recomandări acționabile** pentru pașii următori.

### 2.3 Evaluarea HR (Evaluarea Maturității Resurselor Umane)
O secțiune specializată unde companiile pot realiza un audit al departamentului de HR pe 8 sub-dimensiuni (strategie, cultură, recrutare, performanță, digitalizare, conformitate legală etc.):
*   Utilizatorul completează datele companiei (Nume companie, Industrie, Dimensiune, Tip acționariat, Rol respondent).
*   Completează secțiunile din modulele HR.
*   Primește un raport complet pe 90 de zile, împărțit pe faze:
    *   *Zilele 1–30: Urgențe și Stabilizare*
    *   *Zilele 31–60: Standardizare și Proceduri*
    *   *Zilele 61–90: Evaluare și KPIs de personal*

### 2.4 Sistemul de Programări (Booking Calendar)
Clienții interesați pot programa o sesiune de consultanță direct pe site:
1.  Aleg o dată disponibilă din calendarul interactiv.
2.  Selectează un interval orar liber (calculat în timp real în funcție de disponibilitatea administratorului și a buffer-elor de timp).
3.  Completează datele de contact și detalii despre proiect.
4.  Primesc un email de confirmare cu detaliile programării (starea inițială fiind *În așteptare/Pending*).

---

## 3. Autentificarea și Rolurile Utilizatorilor

Accesul la panoul de administrare se face prin pagina de `/login` securizată.

### 3.1 Structura Rolurilor (RBAC)
Platforma dispune de trei roluri de acces:
1.  **ADMIN**: Acces total. Poate gestiona utilizatorii echipei, setările globale de calendar, conținutul blogului, lead-urile și configurările de chestionare.
2.  **EDITOR**: Poate gestiona conținutul blogului, chestionarele și vizualiza lead-urile. Nu are acces la setările globale de sistem sau la managementul altor administratori.
3.  **VIEWER**: Acces exclusiv de citire. Poate vizualiza doar Dashboard-ul, secțiunea de lead-uri și chestionarele, fără a le putea modifica.

### 3.2 Autentificarea Securizată
*   Sistemul permite logarea cu email și parolă criptată.
*   **Autentificarea cu doi factori (2FA)**: Utilizatorul poate activa 2FA din profilul său, necesitând introducerea unui cod dinamic generat pe un dispozitiv mobil autorizat la fiecare autentificare.
*   **Dispozitive de încredere (Trusted Devices)**: La logare, utilizatorul poate bifa „Ține-mă minte pe acest dispozitiv” pentru a evita solicitările repetate de 2FA pe parcursul unei perioade definite.

---

## 4. Panoul de Administrare (Dashboard)

După autentificare, utilizatorii autorizați ajung în panoul de control dedicat.

### 4.1 Ecranul Principal (Dashboard)
Oferă o privire de ansamblu asupra performanței site-ului:
*   Widget-uri cu statistici în timp real (număr total de lead-uri nou, programări active, vizualizări pe chestionare).
*   Grafice simple de activitate.
*   Lista celor mai recente lead-uri sosite în sistem.

### 4.2 Gestiunea Programărilor (Appointments)
Ruta: `/admin/appointments`
*   **Vizualizare**: Calendar și listă cu toate programările clienților.
*   **Acțiuni**:
    *   *Aprobare/Respingere*: Schimbarea stării programării.
    *   *Link-uri de întâlnire*: Editarea programării pentru a introduce link-uri de Google Meet sau Zoom.
    *   *Pregătire AI*: Platforma oferă sugestii generate de AI pentru a pregăti întâlnirea pe baza răspunsurilor anterioare oferite de lead-ul respectiv.

### 4.3 Gestiunea Chestionarelor (Questionnaires)
Ruta: `/admin/questionnaires`
*   **Vizualizare**: Lista tuturor chestionarelor create (Draft, Published, Archived).
*   **Creare/Editare chestionar**:
    *   *Editor întrebări*: Adăugarea de întrebări cu tipurile: TEXT, SINGLE_CHOICE, MULTIPLE_CHOICE, RATING.
    *   *Reguli de afișare*: Crearea de reguli logice (ex. Afișează Întrebarea B doar dacă la Întrebarea A s-a răspuns cu „Da”).
    *   *Interpretări de scor*: Definirea intervalelor de scor (ex. 0-35% = Maturitate scăzută, 70-100% = Maturitate excelentă) și asocierea recomandărilor automate.
*   **Asistent AI**: Opțiunea de a genera un set de întrebări pe baza unui subiect ales de administrator, folosind inteligența artificială integrată.

### 4.4 Gestiunea Conținutului (Blog & Import DOCX)
Ruta: `/admin/content`
*   **Management Articole**: Adăugarea, editarea și ștergerea articolelor de blog.
*   **Editor Tiptap**: Editor vizual complet (WYSIWYG) ce permite formatarea avansată a textului, adăugarea de imagini și clipuri YouTube.
*   **Optimizare SEO**: Pentru fiecare articol se pot configura separat câmpurile *SEO Title* și *SEO Description* pentru o indexare optimă în Google.
*   **Import din fișiere Microsoft Word (.docx)**: Permite importul unui document Word existent și conversia sa automată în cod HTML curat, gata de publicare ca articol de blog.

### 4.5 Gestiunea Lead-urilor (Leads Inbox)
Ruta: `/admin/leads`
*   **Vizualizare**: Tabel complet cu toți clienții care au trimis chestionare.
*   **Detalii Lead**: Clic pe un lead deschide un panou lateral (*slide-over*) cu:
    *   Date de contact.
    *   Răspunsurile detaliate oferite la fiecare întrebare.
    *   **Analiza AI Insights**: Raport detaliat generat automat pe baza răspunsurilor primite.
    *   **Timeline și Note**: Jurnal de activitate (ex: „Status schimbat din Nou în Contactat”) și posibilitatea de a adăuga note interne scrise de administratori pentru a urmări evoluția discuțiilor.
*   **Export**: Posibilitatea de a descărca baza de date de lead-uri în format CSV.

### 4.6 Setări de Profil, Securitate și Calendar
Ruta: `/admin/settings` sau `/dashboard/settings`
Aici, utilizatorii își pot configura propriul mediu de lucru:
*   **Date Generale**: Actualizarea numelui, telefonului, companiei și a fusului orar.
*   **Securitate**:
    *   Schimbarea parolei.
    *   Activarea/Dezactivarea 2FA.
    *   *Security Logs*: Jurnalul de accesări (data, IP, eveniment precum Logare Reușită, Logare Eșuată).
    *   *Trusted Devices*: Lista dispozitivelor înregistrate ca fiind sigure pentru a ocoli 2FA.
*   **Configurare Calendar**:
    *   Setarea duratei de bază a întâlnirilor (ex. 30 sau 60 de minute).
    *   Timpul de siguranță între întâlniri (*buffer time*, ex: 15 minute).
    *   Perioada minimă de preaviz înainte ca un client să poată rezerva o oră (ex. 12 ore).
    *   Stabilirea orelor de program săptămânale pe zile (ex: Luni-Vineri, 09:00 - 17:00).
    *   *Blocked Dates*: Posibilitatea de a bloca zile specifice din calendar (concedii, sărbători legale).
