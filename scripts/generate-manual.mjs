/**
 * Generates the USER GUIDE (Ghid de utilizare) Word document for the
 * VreauDigitalizare platform — focused on how to actually use the site,
 * step by step, with screenshots. Same design as the technical documentation.
 * Run with: node scripts/generate-manual.mjs
 */
import {
  H1, H2, P, BULLET, STEP, figure, spacer, pageBreak, cover, buildDoc, writeDoc,
} from "./doc-common.mjs";

const children = [];

// Cover + Cuprins
children.push(...cover("Ghid de utilizare al platformei", "Manual pentru utilizatori și administratori"));

// 1. Introducere
children.push(
  H1("1. Introducere"),
  P("VreauDigitalizare este o platformă online care ajută companiile să afle cât de pregătite sunt pentru transformarea digitală și ce pași concreți pot urma mai departe. Acest ghid explică, pas cu pas, cum se folosește site-ul — atât de către vizitatori (companiile care completează o evaluare), cât și de către administratori (echipa care gestionează platforma)."),
  P("Nu sunt necesare cunoștințe tehnice. Tot ce trebuie este un browser web modern (Chrome, Edge, Firefox sau Safari) și o conexiune la internet."),
  ...figure("01-home-hero.png", "Figura 1 — Pagina principală a platformei VreauDigitalizare."),
  H2("Ce poți face pe platformă"),
  BULLET("Evaluare gratuită", "completezi un chestionar scurt și afli nivelul de maturitate digitală al companiei tale."),
  BULLET("Raport vizual instant", "primești un scor, un grafic radar și recomandări personalizate."),
  BULLET("Programare consultație", "poți solicita o discuție cu echipa, direct din raport."),
  BULLET("Administrare", "administratorii gestionează chestionare, articole, lead-uri și statistici dintr-un singur panou."),
  pageBreak(),
);

// 2. Navigarea pe site
children.push(
  H1("2. Navigarea pe site"),
  P("După ce accesezi pagina principală, în partea de sus găsești meniul de navigare, poziționat lângă siglă. Din el poți ajunge rapid în oricare zonă a site-ului."),
  BULLET("Acasă", "pagina principală, cu prezentarea platformei și butonul de start al evaluării."),
  BULLET("Servicii", "detalii despre serviciile de digitalizare oferite."),
  BULLET("Chestionare", "lista tuturor evaluărilor disponibile."),
  BULLET("Blog", "articole și resurse despre digitalizare."),
  ...figure("04-services.png", "Figura 2 — Pagina de servicii.", 560, 720),
  H2("Tema luminoasă și întunecată"),
  P("În colțul din dreapta sus se află un buton pentru schimbarea temei. Poți comuta oricând între modul luminos și cel întunecat, în funcție de preferință — întreaga interfață se adaptează automat."),
  pageBreak(),
);

// 3. Completarea unui chestionar
children.push(
  H1("3. Completarea unui chestionar"),
  P("Chestionarul este partea centrală a platformei. Îl poți parcurge în aproximativ 5 minute. Urmează pașii de mai jos."),
  STEP(1, "Din meniu, accesează secțiunea „Chestionare” și alege evaluarea dorită din listă."),
  ...figure("03-chestionare-list.png", "Figura 3 — Lista de chestionare disponibile.", 560, 700),
  STEP(2, "Citește ecranul de introducere, care îți spune câte întrebări are și cât durează, apoi apasă butonul de start."),
  ...figure("05-questionnaire-start.png", "Figura 4 — Ecranul de start al unui chestionar."),
  STEP(3, "Răspunde la întrebări, una câte una. Bara de progres din partea de sus îți arată cât ai parcurs. Selectează opțiunea care descrie cel mai bine situația companiei tale și treci la următoarea întrebare."),
  ...figure("06-questionnaire-question.png", "Figura 5 — O întrebare din chestionar, în timpul completării."),
  STEP(4, "La final, introdu datele de contact (nume, email și, opțional, numele companiei). Acestea sunt necesare pentru a genera raportul personalizat."),
  ...figure("07-questionnaire-lead.png", "Figura 6 — Formularul de contact, înainte de generarea raportului.", 560, 720),
  H2("Sfaturi"),
  BULLET("Răspunde sincer", "raportul este util doar dacă reflectă situația reală a companiei."),
  BULLET("Nu te grăbi", "poți reveni asupra unei întrebări folosind butonul de navigare înapoi."),
  pageBreak(),
);

// 4. Raportul de maturitate
children.push(
  H1("4. Citirea raportului de maturitate"),
  P("Imediat după trimiterea datelor, platforma calculează automat rezultatul și îți afișează un raport vizual complet. Iată cum îl interpretezi."),
  BULLET("Scorul general", "afișat sub forma unui inel animat, împreună cu nivelul atins: Începător, În Dezvoltare, Avansat sau Expert."),
  BULLET("Graficul radar", "arată performanța pe cele cinci dimensiuni evaluate — Infrastructură, Securitate, Automatizare, Competențe Digitale și Date & Analiză. Cu cât zona colorată este mai extinsă, cu atât compania este mai matură digital."),
  BULLET("Detalierea pe categorii", "fiecare dimensiune are o bară de progres cu procentul obținut; platforma evidențiază automat punctul forte și zona care necesită atenție."),
  BULLET("Recomandările", "sugestii concrete de îmbunătățire, prioritizate în funcție de categoriile cu scor scăzut. Atunci când sunt generate cu ajutorul inteligenței artificiale, apar marcate cu eticheta „Generat de AI”."),
  ...figure("08-spider-result.png", "Figura 7 — Raportul final: scor, grafic radar, detaliere pe categorii și recomandări.", 460, 780),
  H2("După raport"),
  P("Din ecranul de rezultat poți solicita o consultație gratuită cu echipa VreauDigitalizare. Apasă butonul de programare și completează detaliile — echipa te va contacta folosind informațiile din raportul tău."),
  pageBreak(),
);

// 5. Panoul de administrare
children.push(
  H1("5. Panoul de administrare"),
  P("Panoul de administrare este o zonă securizată, disponibilă doar pentru utilizatorii cu rol de administrator. Aici se gestionează tot conținutul și se urmăresc rezultatele."),
  H2("5.1 Autentificarea"),
  STEP(1, "Accesează pagina de autentificare a administratorului."),
  STEP(2, "Introdu adresa de email și parola contului de administrator, apoi apasă butonul de conectare."),
  ...figure("09-login.png", "Figura 8 — Pagina de autentificare pentru administratori."),
  H2("5.2 Ce poți face în panou"),
  BULLET("Dashboard", "vizualizezi indicatorii cheie: număr de lead-uri, chestionare completate și activitate recentă."),
  BULLET("Constructor de chestionare", "creezi și editezi chestionare printr-o interfață de tip drag-and-drop — adaugi întrebări, opțiuni și reguli condiționale."),
  BULLET("Articole de blog", "publici și editezi articole cu ajutorul unui editor vizual."),
  BULLET("Lead-uri", "consulți contactele primite prin chestionare, împreună cu răspunsurile lor."),
  BULLET("Analiză (funnel)", "urmărești câți vizitatori încep un chestionar, câți îl termină și unde renunță — util pentru a îmbunătăți ratele de completare."),
  H2("5.3 Fluxul recomandat pentru administrator"),
  STEP(1, "Te autentifici în panou."),
  STEP(2, "Verifici lead-urile noi primite și analiza de tip funnel."),
  STEP(3, "Actualizezi conținutul (chestionare sau articole), dacă este cazul."),
  STEP(4, "Contactezi lead-urile calificate, folosind contextul oferit de răspunsurile lor."),
  spacer(),
);

// 6. Intrebari frecvente
children.push(
  H1("6. Întrebări frecvente"),
  H2("Cât durează completarea unui chestionar?"),
  P("În medie aproximativ 5 minute, în funcție de numărul de întrebări al chestionarului ales."),
  H2("Costă ceva evaluarea?"),
  P("Nu. Evaluarea maturității digitale este complet gratuită și nu necesită cunoștințe tehnice."),
  H2("Ce se întâmplă cu datele mele de contact?"),
  P("Datele sunt folosite pentru a genera raportul personalizat și pentru ca echipa VreauDigitalizare să te poată contacta, dacă soliciți o consultație."),
  H2("Pot reveni asupra răspunsurilor?"),
  P("Da, în timpul completării poți naviga înapoi pentru a modifica un răspuns, înainte de a trimite chestionarul."),
  H2("Am nevoie de cont pentru a completa un chestionar?"),
  P("Nu. Doar administratorii au nevoie de cont. Vizitatorii completează chestionarul liber și introduc datele de contact abia la final, pentru raport."),
  spacer(),
  H1("Concluzie"),
  P("Acest ghid acoperă tot ce ai nevoie pentru a folosi platforma VreauDigitalizare: de la completarea unui chestionar și interpretarea raportului, până la administrarea conținutului. Pentru detalii despre tehnologiile din spatele platformei, consultă documentul separat „Documentație tehnică”."),
);

const doc = buildDoc({
  title: "Ghid de utilizare VreauDigitalizare",
  description: "Manual de utilizare al platformei VreauDigitalizare",
  headerText: "VreauDigitalizare — Ghid de utilizare",
  children,
});

await writeDoc(doc, "Ghid-Utilizare-VreauDigitalizare.docx");
