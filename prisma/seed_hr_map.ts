import { prisma } from '../src/lib/prisma';

const modules = [
  {
    name: "HR GOVERNANCE & STRATEGIC POSITIONING",
    weight: 15,
    questions: [
      { code: "HRG1", text: "Funcția de resurse umane este formal definită în structura organizației.", options: ["Nu există responsabil clar pentru HR", "Activitățile HR sunt gestionate ad-hoc de management / contabilitate / administrativ", "Există persoană responsabilă, dar rolul nu este clar formalizat", "Există funcție / departament HR clar definit", "Funcția HR are rol strategic clar și poziționare formală în organizație"] },
      { code: "HRG2", text: "Responsabilul HR are pregătire relevantă în managementul resurselor umane.", options: ["Fără pregătire specifică HR", "Cunoștințe dobândite informal", "Cursuri punctuale / experiență practică", "Formare profesională relevantă în HR", "Certificări / dezvoltare continuă / expertiză avansată"] },
      { code: "HRG3", text: "Top management implică funcția HR în deciziile care afectează personalul și organizația.", options: ["HR nu este consultat", "HR este consultat doar administrativ", "HR este consultat uneori", "HR participă regulat la decizii relevante", "HR este partener strategic în procesul decizional"] },
      { code: "HRG4", text: "Managerii de departamente colaborează activ cu HR în probleme legate de oameni.", options: ["Aproape deloc", "Doar când apar probleme urgente", "Colaborare ocazională", "Colaborare regulată", "Colaborare structurată și predictibilă"] },
      { code: "HRG5", text: "Propunerile formulate de HR sunt aprobate și implementate de management.", options: ["Aproape niciodată", "Rareori", "Uneori", "Frecvent", "Aproape întotdeauna"] },
      { code: "HRG6", text: "Organizația are politici și proceduri HR documentate (recrutare, evaluare, concedii, disciplină etc.).", options: ["Nu există documentație", "Există reguli informale", "Există proceduri pentru unele procese", "Majoritatea proceselor sunt documentate", "Procedurile sunt complete, actualizate și utilizate constant"] },
      { code: "HRG7", text: "Procesele HR sunt aplicate consecvent, indiferent de manager sau departament.", options: ["Fiecare procedează diferit", "Există variații mari", "Aplicare relativ consecventă", "Aplicare standard în majoritatea cazurilor", "Aplicare uniformă și auditabilă"] },
      { code: "HRG8", text: "Există indicatori HR monitorizați periodic (ex: fluctuație, absenteism, time-to-hire).", options: ["Nu monitorizăm indicatori", "Ocazional, punctual", "Monitorizăm câțiva indicatori de bază", "Monitorizare periodică structurată", "Dashboard HR cu analiză și decizii bazate pe date"] },
      { code: "HRG9", text: "Există obiective HR definite anual și corelate cu obiectivele companiei.", options: ["Nu există", "Priorități informale", "Obiective parțial definite", "Plan anual clar", "Plan strategic monitorizat prin KPI"] },
      { code: "HRG10", text: "Organizația planifică inițiative HR proactive, nu doar reacționează la probleme.", options: ["Exclusiv reactiv", "Mai ales reactiv", "Mixt", "Predominant planificat", "Management anticipativ bazat pe analiză"] },
      { code: "HRG11", text: "HR are buget dedicat pentru inițiative specifice (training, recrutare, wellbeing etc.).", options: ["Fără buget", "Aprobare punctuală doar la nevoie", "Buget limitat informal", "Buget anual definit", "Buget strategic planificat și urmărit"] },
      { code: "HRG12", text: "Valorile și cultura organizațională sunt clar comunicate angajaților.", options: ["Nu sunt definite", "Există informal", "Sunt comunicate parțial", "Sunt clar definite și comunicate", "Sunt integrate activ în management și comportamente"] },
      { code: "HRG13", text: "Organizația tratează angajații ca resursă strategică, nu exclusiv ca resursă operațională.", options: ["Accent exclusiv pe execuție", "Accent preponderent operațional", "Abordare mixtă", "Oamenii sunt considerați activ strategic", "People-first culture demonstrabilă"] }
    ]
  },
  {
    name: "WORKFORCE PLANNING",
    weight: 10,
    questions: [
      { code: "WFP1", text: "Necesarul de personal este estimat anticipat, pe baza volumului de activitate sau planurilor de business.", options: ["Doar când apare urgența", "Ocazional", "Pentru anumite zone", "Sistematic anual", "Forecast periodic și scenarii"] },
      { code: "WFP2", text: "Există planuri de recrutare bazate pe necesar estimat, nu doar pe posturi vacante apărute.", options: ["Nu există", "Exclusiv reactiv", "Parțial planificat", "Planificare anuală", "Planificare predictivă"] },
      { code: "WFP3", text: "Organizația monitorizează fluctuația de personal și impactul acesteia.", options: ["Nu monitorizăm", "Observăm informal", "Evidență de bază", "Monitorizare periodică", "Analiză + măsuri preventive"] },
      { code: "WFP4", text: "Există o evidență actualizată a competențelor profesionale ale angajaților.", options: ["Nu există", "Informații dispersate", "Evidență parțială", "Evidență structurată", "Skill matrix actualizat periodic"] },
      { code: "WFP5", text: "Organizația identifică competențele critice necesare pentru viitor.", options: ["Nu analizăm", "Doar intuitiv", "Uneori", "Analiză structurată", "Strategic workforce capability planning"] },
      { code: "WFP6", text: "Distribuția personalului pe roluri este evaluată periodic pentru eficiență operațională.", options: ["Niciodată", "Foarte rar", "Ocazional", "Periodic", "Sistematic pe bază de indicatori"] },
      { code: "WFP7", text: "Există identificare a pozițiilor-cheie care ar genera risc dacă devin vacante.", options: ["Nu", "Informal", "Parțial", "Formalizat", "Cu planuri de continuitate"] },
      { code: "WFP8", text: "Există soluții pentru succesiune internă pe roluri critice.", options: ["Nu există", "Reacție punctuală", "Pentru unele poziții", "Proces formal", "Succession planning matur"] },
      { code: "WFP9", text: "Mobilitatea internă este utilizată ca soluție pentru acoperirea nevoilor de personal.", options: ["Niciodată", "Rareori", "Ocazional", "Frecvent", "Politică structurată de internal mobility"] },
      { code: "WFP10", text: "Datele despre angajați sunt centralizate și ușor accesibile pentru decizii HR.", options: ["Exclusiv manual / dispersate", "Parțial centralizate", "Organizare de bază", "Centralizare bună", "HR data management matur"] },
      { code: "WFP11", text: "Organizația utilizează date HR pentru planificarea deciziilor privind personalul.", options: ["Nu", "Foarte rar", "Uneori", "Frecvent", "Decizii bazate pe analiză de date (data analytics)"] }
    ]
  },
  {
    name: "RECRUITMENT & SELECTION",
    weight: 15,
    questions: [
      { code: "REC1", text: "Organizația are fișe de post actualizate pentru pozițiile existente.", options: ["Nu există fișe de post", "Există pentru unele poziții, dar sunt depășite", "Există pentru majoritatea pozițiilor, cu actualizare ocazională", "Sunt actualizate periodic și utilizate în procesele HR", "Sunt integrate în recrutare, evaluare și dezvoltare"] },
      { code: "REC2", text: "Profilul candidatului ideal (competențe, experiență, comportamente) este clar definit înainte de recrutare.", options: ["Nu este definit", "Este stabilit informal, intuitiv", "Este definit pentru unele recrutări", "Este definit sistematic înaintea recrutării", "Există profiluri standardizate și validate împreună cu managerii"] },
      { code: "REC3", text: "Necesarul de recrutare este planificat anticipat, nu doar ca reacție la plecări sau urgențe.", options: ["Exclusiv reactiv", "Predominant reactiv", "Uneori planificat", "Majoritar planificat", "Planificare predictivă bazată pe business forecast"] },
      { code: "REC4", text: "Organizația utilizează activ canale multiple pentru atragerea candidaților (job boards, LinkedIn, recomandări interne etc).", options: ["1 canal ocazional", "1–2 canale utilizate limitat", "2–3 canale recurente", "Minimum 4 canale active", "Strategie multi-channel monitorizată prin rezultate"] },
      { code: "REC5", text: "Organizația utilizează programe de recomandare internă (employee referral) pentru recrutare.", options: ["Nu există", "Foarte rar", "Ocazional", "Frecvent", "Program formal cu monitorizare rezultate"] },
      { code: "REC6", text: "Organizația desfășoară activități de employer branding pentru atragerea candidaților.", options: ["Nu există", "Acțiuni ocazionale", "1–2 inițiative recurente", "Minimum 3 acțiuni recurente", "Strategie formală cu indicatori de impact"] },
      { code: "REC7", text: "Procesul de recrutare urmează pași standard definiți și documentați.", options: ["Nu există proces standard", "Depinde de manager / caz", "Există practici parțiale", "Proces standard aplicat consecvent", "Proces standard monitorizat și optimizat"] },
      { code: "REC8", text: "Responsabilitățile între HR și managerii operaționali în recrutare sunt clar definite.", options: ["Nu sunt clare", "Frecvent confuze", "Claritate parțială", "Clar definite", "Clar definite și aplicate consecvent"] },
      { code: "REC9", text: "Durata procesului de recrutare (time-to-hire) este monitorizată.", options: ["Nu se măsoară", "Estimări informale", "Monitorizare ocazională", "Monitorizare periodică", "KPI activ utilizat pentru optimizare"] },
      { code: "REC10", text: "Organizația utilizează criterii standard de selecție definite înainte de evaluarea candidaților.", options: ["Nu există", "Criterii intuitive", "Criterii pentru unele recrutări", "Criterii standard aplicate constant", "Criterii calibrate și revizuite periodic"] },
      { code: "REC11", text: "Interviurile de selecție utilizează ghiduri sau structuri standardizate.", options: ["Interviuri complet nestructurate", "Depinde de intervievator", "Structură parțială", "Ghid standard aplicat constant", "Interviuri calibrate și evaluate"] },
      { code: "REC12", text: "Organizația utilizează instrumente suplimentare de evaluare a candidaților (teste, studii de caz).", options: ["Nu utilizăm", "Foarte rar", "Pentru anumite roluri", "Frecvent", "Sistematic, în funcție de profilul postului"] },
      { code: "REC13", text: "Deciziile de selecție sunt luate pe baza unor criterii obiective și documentate.", options: ["Predominant subiectiv", "Mai degrabă intuitiv", "Mixt", "Predominant obiectiv", "Complet documentat și auditabil"] },
      { code: "REC14", text: "Candidații primesc comunicare clară și feedback privind procesul de recrutare.", options: ["Aproape niciodată", "Doar uneori", "Comunicarea este inconsistentă", "Feedback oferit în majoritatea cazurilor", "Candidate communication standardizată și monitorizată"] },
      { code: "REC15", text: "Experiența candidaților în procesul de recrutare este evaluată.", options: ["Nu evaluăm", "Foarte rar", "Ocazional", "Periodic", "Sistematic + măsuri de îmbunătățire"] },
      { code: "REC16", text: "Există un proces formal de transfer de la recrutare la onboarding.", options: ["Nu există", "Transfer informal", "Parțial structurat", "Proces clar definit", "Proces integrat și monitorizat"] }
    ]
  },
  {
    name: "PERFORMANCE MANAGEMENT, MOTIVATION & REWARDS",
    weight: 20,
    questions: [
      { code: "PER1", text: "Organizația utilizează un proces formal de evaluare a performanței angajaților.", options: ["Nu există evaluare formală", "Evaluare ocazională / informală", "Aplicată doar anumitor categorii", "Aplicată constant pentru majoritatea angajaților", "Proces formal complet, documentat și revizuit periodic"] },
      { code: "PER2", text: "Fiecare angajat are obiective clare de performanță definite.", options: ["Nu există obiective clare", "Obiective stabilite informal", "Obiective doar pentru anumite roluri", "Obiective clare pentru majoritatea angajaților", "Obiective standardizate și corelate cu business goals"] },
      { code: "PER3", text: "Obiectivele individuale sunt măsurabile și evaluabile (ex. KPI, targeturi).", options: ["Nu sunt măsurabile", "Rareori măsurabile", "Parțial măsurabile", "Majoritar măsurabile", "Complet definite prin indicatori"] },
      { code: "PER4", text: "Performanța este evaluată pe baza unor criterii cunoscute anticipat de angajați.", options: ["Nu există criterii clare", "Criterii comunicate inconsistent", "Claritate parțială", "Criterii clare și comunicate", "Criterii transparente și formal documentate"] },
      { code: "PER5", text: "Procesul de evaluare este aplicat consecvent între departamente și manageri.", options: ["Fiecare manager procedează diferit", "Diferențe mari între departamente", "Aplicare relativ uniformă", "Proces standard aplicat consistent", "Proces calibrat și auditabil"] },
      { code: "PER6", text: "Managerii oferă feedback structurat privind performanța angajaților.", options: ["Doar când apar probleme", "Foarte rar", "Ocazional", "Periodic", "Feedback continuu și structurată"] },
      { code: "PER7", text: "Există întâlniri periodice dedicate discuțiilor despre performanță și dezvoltare.", options: ["Nu există", "Foarte rar", "Ocazional", "Periodic", "Parte integrată din cultura managerială"] },
      { code: "PER8", text: "Rezultatele evaluării performanței conduc la acțiuni concrete (dezvoltare, promovare).", options: ["Nu generează acțiuni", "Rareori", "Uneori", "Frecvent", "Sistematic și documentat"] },
      { code: "PER9", text: "Organizația utilizează criterii clare pentru acordarea recompenselor financiare.", options: ["Nu există criterii clare", "Decizii predominant subiective", "Criterii parțial definite", "Criterii clare și aplicate", "Sistem transparent și predictibil"] },
      { code: "PER10", text: "Performanța influențează direct recompensarea financiară.", options: ["Nu influențează", "Foarte puțin", "Influență moderată", "Influență clară", "Corelare formală și consistentă"] },
      { code: "PER11", text: "Organizația utilizează forme variabile de recompensare (bonusuri, incentive schemes).", options: ["Nu există", "Foarte rar", "Limitat", "Frecvent", "Sistem formal de reward management"] },
      { code: "PER12", text: "Politica salarială este percepută ca echitabilă intern.", options: ["Percepție puternic negativă", "Frecvente nemulțumiri", "Percepție mixtă", "Majoritar pozitivă", "Echitate monitorizată activ"] },
      { code: "PER13", text: "Nivelul salarial este competitiv față de piața relevantă.", options: ["Mult sub piață", "Sub piață", "Aproximativ comparabil", "Competitiv", "Benchmark salarial activ"] },
      { code: "PER14", text: "Organizația utilizează forme non-financiare de motivare (recognition, beneficii).", options: ["Nu există", "Foarte rar", "Inițiative punctuale", "Practici recurente", "Strategie coerentă de motivare non-financiară"] },
      { code: "PER15", text: "Performerii sunt recunoscuți vizibil în organizație.", options: ["Nu există recunoaștere formală", "Rareori", "Ocazional", "Frecvent", "Program formal de recognition"] },
      { code: "PER16", text: "Managerii utilizează adaptat diferite metode de motivare în funcție de echipă / individ.", options: ["Nu", "Foarte rar", "Uneori", "Frecvent", "Practică managerială matură"] },
      { code: "PER17", text: "Organizația măsoară periodic satisfacția angajaților.", options: ["Nu măsurăm", "Foarte rar", "Ocazional", "Periodic", "Sistematic cu follow-up"] },
      { code: "PER18", text: "Rezultatele privind satisfacția angajaților influențează deciziile manageriale.", options: ["Nu influențează", "Foarte puțin", "Uneori", "Frecvent", "Decizii bazate pe feedback și date"] },
      { code: "PER19", text: "Promovările sunt bazate predominant pe performanță și competență.", options: ["Predominant arbitrar", "Mai degrabă subiectiv", "Mixt", "Predominant meritocratic", "Proces formal și transparent"] },
      { code: "PER20", text: "Angajații percep corectitudine în evaluare și recompensare.", options: ["Percepție negativă puternică", "Nemulțumiri frecvente", "Percepție mixtă", "Majoritar pozitivă", "Nivel ridicat de încredere și fairness"] }
    ]
  },
  {
    name: "LEARNING & DEVELOPMENT",
    weight: 10,
    questions: [
      { code: "LND1", text: "Organizația are o abordare structurată privind dezvoltarea profesională a angajaților.", options: ["Nu există abordare clară", "Acțiuni punctuale, reactive", "Inițiative parțial structurate", "Plan coerent de dezvoltare", "Strategie formală de learning & development"] },
      { code: "LND2", text: "Există obiective clare privind dezvoltarea competențelor angajaților.", options: ["Nu există", "Foarte informal", "Pentru anumite categorii", "Clar definite pentru majoritatea angajaților", "Integrate în strategia organizației"] },
      { code: "LND3", text: "Bugetul pentru training și dezvoltare este planificat anual.", options: ["Nu există buget", "Aprobare doar punctuală", "Buget limitat informal", "Buget anual dedicat", "Buget strategic monitorizat"] },
      { code: "LND4", text: "Nevoile de instruire sunt identificate printr-un proces formal.", options: ["Nu sunt analizate", "Decizii intuitive", "Analiză ocazională", "Analiză periodică structurată", "Analiză continuă bazată pe date"] },
      { code: "LND5", text: "Managerii contribuie activ la identificarea nevoilor de dezvoltare ale echipelor lor.", options: ["Nu", "Rareori", "Uneori", "Frecvent", "Parte formală din management practice"] },
      { code: "LND6", text: "Rezultatele evaluării performanței sunt utilizate pentru definirea nevoilor de dezvoltare.", options: ["Nu", "Foarte rar", "Uneori", "Frecvent", "Sistematic și documentat"] },
      { code: "LND7", text: "Angajații participă regulat la programe de formare profesională.", options: ["Aproape deloc", "Foarte rar", "Ocazional", "Periodic", "Parte normală a culturii organizaționale"] },
      { code: "LND8", text: "Organizația utilizează formate diverse de învățare (training, coaching, e-learning).", options: ["Un singur format", "1–2 formate limitate", "Câteva formate recurente", "Minimum 4 formate", "Ecosistem divers de învățare"] },
      { code: "LND9", text: "Organizația utilizează traineri interni pentru transfer de know-how.", options: ["Nu", "Foarte rar", "Ocazional", "Frecvent", "Program formal de internal trainers"] },
      { code: "LND10", text: "Organizația utilizează expertiză externă pentru dezvoltarea angajaților.", options: ["Nu", "Foarte rar", "Ocazional", "Frecvent", "Strategic și planificat"] },
      { code: "LND11", text: "Învățarea continuă este încurajată activ în organizație.", options: ["Nu este încurajată", "Mesaje ocazionale", "Sprijin limitat", "Clar susținută", "Parte a culturii organizaționale"] },
      { code: "LND12", text: "Angajații au acces facil la oportunități de învățare relevante.", options: ["Acces foarte limitat", "Acces dificil", "Acces moderat", "Acces bun", "Acces facil și predictibil"] },
      { code: "LND13", text: "Schimbul intern de cunoștințe este încurajat.", options: ["Nu", "Foarte rar", "Ocazional", "Frecvent", "Practică organizațională matură"] },
      { code: "LND14", text: "Managerii beneficiază de programe dedicate dezvoltării competențelor de leadership.", options: ["Nu există", "Foarte rar", "Ocazional", "Periodic", "Program formal de leadership development"] },
      { code: "LND15", text: "Noii manageri primesc suport pentru tranziția în rol managerial.", options: ["Nu", "Foarte rar", "Uneori", "Frecvent", "Proces formal de management onboarding"] },
      { code: "LND16", text: "Angajații discută periodic despre dezvoltarea carierei lor în organizație.", options: ["Niciodată", "Foarte rar", "Ocazional", "Periodic", "Parte formală din people management"] },
      { code: "LND17", text: "Există oportunități interne de dezvoltare profesională sau mobilitate.", options: ["Nu există", "Foarte limitate", "Unele oportunități", "Frecvente", "Sistem clar de career development"] },
      { code: "LND18", text: "Impactul programelor de formare este evaluat.", options: ["Nu evaluăm", "Feedback informal", "Evaluare punctuală", "Evaluare periodică", "Evaluare structurată cu indicatori"] },
      { code: "LND19", text: "Organizația urmărește dacă noile competențe sunt aplicate efectiv în muncă.", options: ["Nu", "Foarte rar", "Uneori", "Frecvent", "Sistematic"] }
    ]
  },
  {
    name: "EMPLOYEE EXPERIENCE & RETENTION",
    weight: 10,
    questions: [
      { code: "EXR1", text: "Organizația măsoară periodic satisfacția sau engagement-ul angajaților.", options: ["Nu măsurăm deloc", "Foarte rar / informal", "Ocazional", "Periodic", "Sistematic, cu instrumente dedicate"] },
      { code: "EXR2", text: "Rezultatele măsurării satisfacției angajaților conduc la acțiuni concrete de îmbunătățire.", options: ["Nu există follow-up", "Rareori", "Uneori", "Frecvent", "Sistematic și documentat"] },
      { code: "EXR3", text: "Organizația colectează feedback informal și formal de la angajați despre experiența lor de lucru.", options: ["Nu", "Foarte rar", "Ocazional", "Frecvent", "Parte integrată din cultura organizațională"] },
      { code: "EXR4", text: "Angajații au canale clare prin care își pot exprima opiniile, preocupările sau sugestiile.", options: ["Nu există", "Foarte limitat", "Unele canale", "Canale clare și utilizate", "Sistem structurat de employee voice"] },
      { code: "EXR5", text: "Comunicarea internă privind deciziile importante este clară și predictibilă.", options: ["Foarte slabă", "Inconsistentă", "Moderată", "Bună", "Matură și bine structurată"] },
      { code: "EXR6", text: "Managerii ascultă activ feedback-ul echipelor și reacționează constructiv.", options: ["Aproape niciodată", "Rareori", "Uneori", "Frecvent", "Practică managerială constantă"] },
      { code: "EXR7", text: "Organizația implementează măsuri pentru susținerea wellbeing-ului angajaților.", options: ["Nu există", "Inițiative punctuale", "Unele măsuri recurente", "Program coerent", "Strategie formală de wellbeing"] },
      { code: "EXR8", text: "Organizația monitorizează riscuri privind stresul, burnout-ul sau suprasolicitarea.", options: ["Nu", "Doar când apar probleme", "Ocazional", "Periodic", "Sistematic și preventiv"] },
      { code: "EXR9", text: "Managerii sunt preocupați de echilibrul dintre performanță și sănătatea echipelor.", options: ["Nu", "Foarte rar", "Uneori", "Frecvent", "Parte din cultura managerială"] },
      { code: "EXR10", text: "Organizația monitorizează fluctuația de personal (turnover).", options: ["Nu", "Informal", "Monitorizare de bază", "Monitorizare periodică", "KPI activ cu analiză cauzală"] },
      { code: "EXR11", text: "Există măsuri deliberate pentru reducerea fluctuației de personal.", options: ["Nu există", "Reacții punctuale", "Unele inițiative", "Program coerent", "Strategie formală de retenție"] },
      { code: "EXR12", text: "Organizația identifică pozițiile / categoriile de personal cu risc ridicat de plecare.", options: ["Nu", "Intuitiv", "Uneori", "Analiză periodică", "Risk monitoring formal"] },
      { code: "EXR13", text: "Organizația realizează exit interviews atunci când angajații părăsesc compania.", options: ["Niciodată", "Foarte rar", "Uneori", "Frecvent", "Standard procedural"] },
      { code: "EXR14", text: "Datele colectate din exit interviews sunt analizate și utilizate pentru îmbunătățire.", options: ["Nu", "Foarte rar", "Uneori", "Frecvent", "Sistematic cu măsuri concrete"] },
      { code: "EXR15", text: "Organizația discută activ cu angajații-cheie despre motivele pentru care aleg să rămână sau să plece.", options: ["Nu", "Foarte rar", "Ocazional", "Frecvent", "Practică formală"] },
      { code: "EXR16", text: "Există inițiative dedicate fidelizării angajaților valoroși.", options: ["Nu există", "Inițiative punctuale", "Unele măsuri recurente", "Program clar", "Strategie diferențiată de retenție"] },
      { code: "EXR17", text: "Angajații au posibilitatea de dezvoltare sau mobilitate internă înainte de a căuta oportunități externe.", options: ["Nu există", "Foarte rar", "Uneori", "Frecvent", "Politică formală de mobilitate internă"] },
      { code: "EXR18", text: "Angajații percep că organizația oferă perspective de evoluție profesională.", options: ["Percepție negativă puternică", "Perspective limitate", "Percepție mixtă", "Perspective clare", "Perspective bine comunicate și susținute"] }
    ]
  },
  {
    name: "HR DIGITALIZATION",
    weight: 5,
    questions: [
      { code: "DIG1", text: "Organizația utilizează un sistem digital dedicat pentru administrarea datelor de personal.", options: ["Exclusiv hârtie / Excel dispersat", "Excel / fișiere locale limitate", "Soluții digitale parțiale", "Sistem digital utilizat pentru majoritatea datelor HR", "Platformă HR integrată și centralizată"] },
      { code: "DIG2", text: "Datele despre angajați sunt actualizate, centralizate și ușor accesibile persoanelor autorizate.", options: ["Foarte dispersate", "Acces dificil", "Parțial centralizate", "Bună centralizare", "Management matur al datelor HR"] },
      { code: "DIG3", text: "Documentele HR sunt gestionate digital.", options: ["Exclusiv pe hârtie", "Predominant hârtie", "Mix hârtie + digital", "Predominant digital", "Flux complet digital document management"] },
      { code: "DIG4", text: "Procesele administrative HR sunt automatizate parțial sau complet.", options: ["Exclusiv manual", "Foarte puțin automatizat", "Automatizare limitată", "Mai multe procese automatizate", "Automatizare matură a workflow-urilor"] },
      { code: "DIG5", text: "Procesele repetitive HR consumatoare de timp au fost simplificate sau digitalizate.", options: ["Nu", "Foarte puțin", "Unele procese", "Majoritatea proceselor repetitive", "Optimizare continuă a proceselor"] },
      { code: "DIG6", text: "Angajații au acces digital la informații sau servicii HR fără intervenție manuală.", options: ["Nu există", "Foarte limitat", "Unele funcționalități", "Multiple servicii disponibile", "Self-service matur și utilizat activ"] },
      { code: "DIG7", text: "Managerii au acces la informații relevante despre echipele lor prin instrumente digitale.", options: ["Nu", "Acces foarte limitat", "Acces parțial", "Acces bun", "Dashboard managerial dedicat"] },
      { code: "DIG8", text: "Organizația utilizează rapoarte digitale pentru monitorizarea indicatorilor HR.", options: ["Nu utilizăm", "Rapoarte manuale rare", "Rapoarte periodice de bază", "Reporting structurat", "Dashboard activ și utilizat în decizii"] },
      { code: "DIG9", text: "Datele HR sunt utilizate pentru luarea deciziilor manageriale.", options: ["Nu", "Foarte rar", "Uneori", "Frecvent", "Data-driven people decisions"] },
      { code: "DIG10", text: "Organizația poate genera rapid rapoarte relevante despre personal.", options: ["Foarte dificil", "Consum mare de timp", "Posibil cu efort moderat", "Rapid", "Instant / dashboard live"] },
      { code: "DIG11", text: "Organizația utilizează instrumente digitale pentru training și dezvoltare.", options: ["Nu", "Foarte rar", "Ocazional", "Frecvent", "Ecosistem digital de learning"] },
      { code: "DIG12", text: "Comunicarea internă utilizează instrumente digitale moderne.", options: ["Foarte limitat", "Utilizare minimă", "Utilizare moderată", "Utilizare activă", "Parte integrată din employee experience"] },
      { code: "DIG13", text: "Datele HR sunt gestionate cu măsuri clare de securitate și control acces.", options: ["Măsuri inexistente", "Măsuri minimale", "Control parțial", "Măsuri clare aplicate", "Standard matur de data governance"] },
      { code: "DIG14", text: "Organizația respectă cerințele GDPR privind datele angajaților.", options: ["Nu există claritate", "Respectare parțială", "Conformitate de bază", "Conformitate clară și documentată", "Management matur de compliance digital"] },
      { code: "DIG15", text: "Funcția HR este deschisă către adoptarea de noi tehnologii și digitalizare.", options: ["Rezistență puternică", "Reticență ridicată", "Deschidere moderată", "Atitudine pozitivă", "Proactivitate în inovare digitală"] },
      { code: "DIG16", text: "Organizația investește în modernizarea digitală a proceselor HR.", options: ["Nu investește", "Foarte rar", "Investiții punctuale", "Investiții recurente", "Strategie activă de digital transformation"] }
    ]
  },
  {
    name: "COMPLIANCE & HR RISK",
    weight: 15,
    questions: [
      { code: "COM1", text: "Documentele obligatorii privind relațiile de muncă sunt complete, actualizate și ușor accesibile.", options: ["Documentație incompletă / neorganizată", "Există lacune semnificative", "Documentație parțial conformă", "Documentație completă și bine organizată", "Sistem matur, auditabil și actualizat constant"] },
      { code: "COM2", text: "Fișele de post sunt utilizate activ ca document managerial, nu doar formal.", options: ["Lipsesc sau sunt pur formale", "Rareori utilizate", "Utilizare ocazională", "Utilizare frecventă", "Integrate în recrutare, evaluare și dezvoltare"] },
      { code: "COM3", text: "Organizația gestionează corect și la timp modificările contractuale.", options: ["Frecvente întârzieri / erori", "Probleme recurente", "Gestionare acceptabilă", "Gestionare bună și predictibilă", "Proces matur și controlat"] },
      { code: "COM4", text: "Organizația urmărește activ modificările legislației muncii relevante.", options: ["Nu există monitorizare", "Reacție doar când apar probleme", "Monitorizare ocazională", "Monitorizare periodică", "Proces formal de compliance monitoring"] },
      { code: "COM5", text: "Politicile și practicile HR sunt actualizate conform cerințelor legale.", options: ["Nu", "Foarte rar", "Uneori", "Frecvent", "Sistematic și documentat"] },
      { code: "COM6", text: "Există suport intern sau extern pentru interpretarea aspectelor juridice de HR.", options: ["Nu există", "Foarte limitat", "Ocazional", "Acces regulat", "Suport clar și predictibil"] },
      { code: "COM7", text: "Organizația are proceduri clare pentru gestionarea situațiilor disciplinare.", options: ["Nu există", "Foarte neclare", "Parțial definite", "Clar definite și utilizabile", "Formalizate și aplicate consecvent"] },
      { code: "COM8", text: "Managerii cunosc regulile și pașii privind gestionarea situațiilor disciplinare sau conflictelor de muncă.", options: ["Nu cunosc", "Cunoștințe foarte limitate", "Cunoștințe moderate", "Nivel bun de cunoaștere", "Instruire formală și aplicare corectă"] },
      { code: "COM9", text: "Conflictele sau reclamațiile angajaților sunt gestionate prin mecanisme clare și echitabile.", options: ["Nu există mecanisme clare", "Gestionare ad-hoc", "Unele practici", "Proceduri clare", "Sistem matur de employee relations"] },
      { code: "COM10", text: "Obligațiile privind sănătatea și securitatea în muncă (SSM) sunt gestionate conform cerințelor legale.", options: ["Probleme majore", "Lacune importante", "Conformitate de bază", "Bună conformitate", "Sistem matur și preventiv"] },
      { code: "COM11", text: "Evaluările și instruirile obligatorii SSM sunt realizate la timp și documentate.", options: ["Frecvente omisiuni", "Probleme recurente", "Acceptabil", "Gestionare bună", "Control matur și predictibil"] },
      { code: "COM12", text: "Organizația gestionează conform obligațiile privind medicina muncii.", options: ["Probleme majore", "Lacune importante", "Conformitate minimă", "Bună conformitate", "Management matur și preventiv"] },
      { code: "COM13", text: "Organizația verifică periodic conformitatea documentelor și proceselor HR.", options: ["Nu verificăm", "Doar când apare o problemă", "Verificări ocazionale", "Verificări periodice", "Audit intern formal HR"] },
      { code: "COM14", text: "Riscurile legate de resurse umane sunt identificate și discutate managerial.", options: ["Nu", "Foarte rar", "Uneori", "Frecvent", "Parte formală din risk management"] },
      { code: "COM15", text: "Organizația are planuri sau măsuri preventive pentru reducerea riscurilor HR.", options: ["Nu există", "Măsuri reactive", "Unele măsuri", "Program coerent", "Strategie preventivă matură"] },
      { code: "COM16", text: "Angajații au posibilitatea de a semnala probleme sau preocupări într-un mod sigur și clar.", options: ["Nu există", "Foarte limitat", "Unele mecanisme", "Canale clare", "Sistem matur și de încredere"] },
      { code: "COM17", text: "Organizația promovează tratament echitabil și decizii HR consistente.", options: ["Frecvente percepții de inechitate", "Probleme recurente", "Situație mixtă", "Percepție majoritar pozitivă", "Standard ridicat de fairness"] }
    ]
  }
];

async function main() {
  console.log('Starting seed process for HR Maturity Map questions...');

  // Create a default questionnaire
  const questionnaire = await prisma.questionnaire.create({
    data: {
      title: "HR Maturity Map",
      description: "Evaluare completă a maturității proceselor de HR din compania ta, structurată pe 8 module strategice.",
      isActive: true,
    }
  });

  console.log(`Created Questionnaire: ${questionnaire.id}`);

  let totalCount = 0;

  for (const module of modules) {
    console.log(`Seeding module: ${module.name} (Weight: ${module.weight}%)`);
    for (const q of module.questions) {
      // Modify options to append the score for simple parsing in backend
      const optionsWithScores = q.options.map((opt, index) => `Scor ${index + 1}: ${opt}`);

      await prisma.question.create({
        data: {
          questionnaireId: questionnaire.id,
          module: module.name,
          itemCode: q.code,
          weight: module.weight, // Pondere la nivel de modul / intrebare
          text: q.text,
          type: "SINGLE_CHOICE",
          options: JSON.stringify(optionsWithScores),
          isCustom: false
        }
      });
      totalCount++;
    }
  }

  console.log(`Successfully seeded ${totalCount} questions.`);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
