const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // 1. Create or find a default admin user (required for Post.authorId)
  let adminUser = await prisma.user.findFirst({ where: { role: 'ADMIN' } });
  if (!adminUser) {
    adminUser = await prisma.user.create({
      data: {
        name: 'Echipa VreauDigitalizare',
        email: 'redactie@vreaudigitalizare.eu',
        role: 'ADMIN',
        image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80',
      },
    });
    console.log('Created admin user:', adminUser.email);
  }

  // 2. Seed categories
  const categories = [
    { name: 'Digitalizare', slug: 'digitalizare', articleCount: 3 },
    { name: 'Automatizare', slug: 'automatizare', articleCount: 2 },
    { name: 'Strategie', slug: 'strategie', articleCount: 2 },
    { name: 'Studii de caz', slug: 'studii-de-caz', articleCount: 1 },
  ];

  const createdCategories = {};
  for (const cat of categories) {
    const existing = await prisma.category.findUnique({ where: { slug: cat.slug } });
    if (!existing) {
      const created = await prisma.category.create({ data: cat });
      createdCategories[cat.slug] = created.id;
      console.log('Created category:', cat.name);
    } else {
      createdCategories[cat.slug] = existing.id;
    }
  }

  // 3. Seed blog posts
  const posts = [
    {
      title: 'Cum să începi digitalizarea companiei tale în 5 pași simpli',
      slug: 'cum-sa-incepi-digitalizarea-companiei',
      excerpt: 'Digitalizarea nu trebuie să fie complicată. Descoperă un plan practic, pas cu pas, adaptat pentru IMM-urile din România.',
      content: `<h2>De ce digitalizarea contează acum mai mult ca oricând</h2>
<p>Companiile care investesc în digitalizare cresc de 3x mai rapid decât cele care rămân ancorate în procese manuale. Nu e vorba de a fi "tech-savvy" — e vorba de supraviețuire pe termen lung.</p>

<h2>Pasul 1: Evaluează situația actuală</h2>
<p>Înainte să implementezi orice soluție, trebuie să știi de unde pleci. Completează chestionarul nostru gratuit de evaluare a maturității digitale și primește un raport detaliat cu punctele forte și punctele slabe ale companiei tale.</p>

<h2>Pasul 2: Digitalizează documentele</h2>
<p>Primul pas concret este să renunți la hârtie. Implementează o soluție cloud (Google Workspace, Microsoft 365) pentru stocarea și colaborarea pe documente. Economisești în medie 2-3 ore pe angajat pe săptămână.</p>

<h2>Pasul 3: Adoptă un CRM</h2>
<p>Un CRM (Customer Relationship Management) este coloana vertebrală a vânzărilor moderne. HubSpot oferă un plan gratuit excelent pentru start. Îți permite să urmărești toți clienții, pipeline-ul de vânzări și comunicările.</p>

<h2>Pasul 4: Automatizează procesele repetitive</h2>
<p>Identifică cele mai repetitive sarcini din companie — trimiterea de email-uri de follow-up, generarea de rapoarte, programarea întâlnirilor — și automatizează-le cu tool-uri ca Zapier sau Make.com.</p>

<h2>Pasul 5: Măsoară și optimizează</h2>
<p>Stabilește KPI-uri clare pentru fiecare inițiativă de digitalizare. Ce nu se măsoară, nu se poate îmbunătăți. Folosește dashboarduri simple pentru a urmări progresul în timp real.</p>

<p>Digitalizarea este un maraton, nu un sprint. Începe mic, măsoară rezultatele și scalează ce funcționează.</p>`,
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      published: true,
      featured: true,
      readingTime: 6,
      tags: ['digitalizare', 'ghid', 'IMM', 'strategie'],
      categorySlug: 'digitalizare',
    },
    {
      title: 'Top 7 instrumente de automatizare pentru IMM-uri în 2025',
      slug: 'top-7-instrumente-automatizare-imm-2025',
      excerpt: 'De la automatizarea email-urilor la gestionarea facturilor — iată cele mai bune tool-uri accesibile pentru companii mici și mijlocii.',
      content: `<h2>Automatizarea nu mai este un privilegiu al corporațiilor</h2>
<p>Acum câțiva ani, automatizarea proceselor era accesibilă doar marilor companii cu bugete uriașe de IT. Astăzi, un IMM poate automatiza zeci de procese cu costuri de câteva sute de lei pe lună.</p>

<h2>1. Zapier — Regele integrărilor</h2>
<p>Conectează peste 6.000 de aplicații fără să scrii o linie de cod. Ideal pentru automatizarea fluxurilor de date între CRM, email marketing și contabilitate.</p>

<h2>2. Make.com (fostul Integromat)</h2>
<p>Mai puternic decât Zapier pentru scenarii complexe. Interfața vizuală face automatizările ușor de înțeles chiar și pentru non-tehnici.</p>

<h2>3. HubSpot CRM (gratuit)</h2>
<p>Automatizează urmărirea leadurilor, email-urile de follow-up și raportarea vânzărilor. Versiunea gratuită este suficientă pentru echipe de până la 10 oameni.</p>

<h2>4. Notion + AI</h2>
<p>Transformă documentația companiei într-o bază de cunoaștere inteligentă. Angajații găsesc răspunsuri în secunde în loc de minute.</p>

<h2>5. Calendly</h2>
<p>Elimină schimbul nesfârșit de email-uri pentru programarea întâlnirilor. Se sincronizează automat cu Google Calendar sau Outlook.</p>

<h2>6. Tidio — Chatbot pentru suport clienți</h2>
<p>Răspunde automat la 70% din întrebările frecvente ale clienților 24/7. Reduce volumul de muncă al echipei de suport și crește satisfacția clienților.</p>

<h2>7. ClickUp — Managementul proiectelor</h2>
<p>O platformă all-in-one pentru task management, colaborare și urmărirea proiectelor. Înlocuiește Excel-urile și email-urile haotice cu un sistem centralizat.</p>`,
      imageUrl: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800&q=80',
      published: true,
      featured: false,
      readingTime: 8,
      tags: ['automatizare', 'tool-uri', 'productivitate'],
      categorySlug: 'automatizare',
    },
    {
      title: 'Maturitate digitală: Ce înseamnă și cum o măsori',
      slug: 'maturitate-digitala-ce-inseamna-cum-o-masori',
      excerpt: 'Maturitatea digitală nu înseamnă să ai cel mai nou software. Înseamnă să folosești tehnologia strategic pentru a crea valoare reală.',
      content: `<h2>Ce este maturitatea digitală?</h2>
<p>Maturitatea digitală descrie capacitatea unei organizații de a utiliza tehnologia digitală pentru a-și atinge obiectivele strategice. Nu este despre câte softuri ai, ci despre cât de bine le folosești.</p>

<h2>Cele 5 niveluri de maturitate digitală</h2>
<p><strong>Nivel 1 — Analogic:</strong> Procesele sunt predominant manuale, pe hârtie. Comunicarea se face prin telefon și față în față.</p>
<p><strong>Nivel 2 — Digital de bază:</strong> Există computere și internet, dar procesele sunt în mare parte manuale, digitizate parțial.</p>
<p><strong>Nivel 3 — Digital structurat:</strong> Procesele sunt documentate digital, există un CRM, colaborarea se face în cloud.</p>
<p><strong>Nivel 4 — Digital avansat:</strong> Automatizări extinse, date integrate, decizii bazate pe analitics în timp real.</p>
<p><strong>Nivel 5 — Digital nativ:</strong> AI și machine learning integrate în procesele de bază, cultura organizațională centrată pe date.</p>

<h2>Cum îți măsori maturitatea digitală?</h2>
<p>Evaluarea maturității digitale implică analiza mai multor dimensiuni: procese interne, experiența clienților, cultura organizațională, infrastructura IT și capacitatea de inovare.</p>

<p>Completează chestionarul nostru gratuit și primești în câteva minute o analiză completă a poziției tale actuale și recomandări personalizate pentru a avansa la următorul nivel.</p>`,
      imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      published: true,
      featured: false,
      readingTime: 5,
      tags: ['maturitate-digitala', 'evaluare', 'strategie'],
      categorySlug: 'digitalizare',
    },
    {
      title: 'Studiu de caz: Cum o firmă de contabilitate a redus cu 60% timpul alocat sarcinilor repetitive',
      slug: 'studiu-caz-firma-contabilitate-automatizare',
      excerpt: 'Povestea reală a unei firme de contabilitate din Cluj care a implementat automatizarea proceselor și a văzut rezultate în prima lună.',
      content: `<h2>Contextul</h2>
<p>O firmă de contabilitate din Cluj cu 8 angajați se confrunta cu o problemă comună: angajații petreceau zilnic 3-4 ore introducând manual date din documente fizice în sistemele informatice.</p>

<h2>Problema principală</h2>
<p>Procesul de lucru arăta astfel: clientul aducea fizic sau trimitea prin email documentele → contabilul le descărca/scana → introduce manual datele în ERP → verifica datele → emitea rapoartele. Un proces de 4-5 ore care putea fi automatizat în mare parte.</p>

<h2>Soluția implementată</h2>
<p>În colaborare cu echipa noastră, firma a implementat:</p>
<ul>
<li>Un portal online pentru upload-ul documentelor de către clienți</li>
<li>OCR (recunoaștere optică a caracterelor) pentru extragerea automată a datelor din facturi</li>
<li>Integrare automată cu ERP-ul existent</li>
<li>Notificări automate pentru clienți</li>
</ul>

<h2>Rezultatele după 3 luni</h2>
<p>Timp economisit per angajat: 2.5 ore/zi → 12.5 ore/săptămână → echivalentul a 1.5 angajați full-time.</p>
<p>Erori de introducere a datelor: reduse cu 94%.</p>
<p>Satisfacția clienților: crescută cu 40% (conform sondajelor interne).</p>
<p>ROI: investiția s-a recuperat în 2.3 luni.</p>

<h2>Lecții învățate</h2>
<p>Automatizarea nu înlocuiește oamenii — îi eliberează să facă muncă de valoare înaltă. Contabilii și-au dedicat mai mult timp consultanței financiare pentru clienți, ceea ce a adus venituri suplimentare firmei.</p>`,
      imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
      published: true,
      featured: false,
      readingTime: 7,
      tags: ['studiu-de-caz', 'contabilitate', 'automatizare', 'ROI'],
      categorySlug: 'studii-de-caz',
    },
    {
      title: 'Strategia digitală pentru 2025: Ghid complet pentru IMM-uri din România',
      slug: 'strategia-digitala-2025-ghid-imm-romania',
      excerpt: 'Ce tendințe tehnologice vor defini 2025 și cum le poți valorifica pentru creșterea afacerii tale. Un ghid practic, fără jargon tehnic.',
      content: `<h2>2025 — Anul consolidării digitale</h2>
<p>Dacă 2023 a fost anul experimentării cu AI și 2024 cel al primelor implementări serioase, 2025 va fi anul în care companiile care au investit în digitalizare vor recolta primele roade semnificative.</p>

<h2>Tendința #1: AI accesibil pentru toți</h2>
<p>Instrumentele de AI au devenit atât de accesibile încât orice firmă poate beneficia de ele. Asistente AI pentru suport clienți, generatoare de conținut, analizatoare de date — toate disponibile la prețuri accesibile pentru IMM-uri.</p>

<h2>Tendința #2: Automatizarea proceselor de back-office</h2>
<p>Facturile, contractele, rapoartele — toate pot fi generate și procesate automat. Firmele care automatizează back-office-ul economisesc în medie 15-20% din costurile operaționale.</p>

<h2>Tendința #3: Cloud-first în orice decizie IT</h2>
<p>Serverele fizice devin o relicvă a trecutului. Cloud-ul oferă scalabilitate, securitate și costuri predictibile. Microsoft Azure și Google Cloud au planuri accesibile chiar și pentru firme mici.</p>

<h2>Cum îți construiești strategia digitală pentru 2025</h2>
<p>Orice strategie digitală de succes pornește de la o evaluare onestă a situației actuale. Unde ești acum? Unde vrei să ajungi? Ce resurse ai disponibile?</p>
<p>Pasul următor este prioritizarea: nu poți digitaliza totul deodată. Identifică procesele cu cel mai mare impact negativ și digitalizează-le primele.</p>`,
      imageUrl: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80',
      published: true,
      featured: false,
      readingTime: 9,
      tags: ['strategie', '2025', 'tendinte', 'IMM'],
      categorySlug: 'strategie',
    },
    {
      title: 'RPA vs. Automatizare tradițională: Ce alegi pentru compania ta?',
      slug: 'rpa-vs-automatizare-traditionala',
      excerpt: 'Robotic Process Automation (RPA) este buzz-wordul momentului. Dar este potrivit pentru compania ta? Comparăm avantajele și dezavantajele.',
      content: `<h2>Ce este RPA?</h2>
<p>Robotic Process Automation (RPA) înseamnă roboți software care imită acțiunile umane pe un computer — deschid aplicații, extrag date, completează formulare, trimit email-uri. Fac exact ce face un om, dar 24/7, fără erori și de 10x mai rapid.</p>

<h2>Automatizare tradițională vs. RPA</h2>
<p>Automatizarea tradițională necesită integrare la nivel de cod/API între sisteme. RPA funcționează la nivel de interfață utilizator (UI), ceea ce îl face ideal pentru sisteme legacy fără API.</p>

<h2>Când să alegi RPA</h2>
<p>RPA este ideal când: lucrezi cu sisteme vechi fără API, procesele sunt bine definite și repetitive, volumul de tranzacții este mare, și nu poți sau nu vrei să modifici sistemele existente.</p>

<h2>Când să alegi automatizarea tradițională</h2>
<p>Automatizarea prin API/integrări este mai potrivită când: ai sisteme moderne cu API-uri disponibile, procesele sunt complexe și necesită logică de business avansată, sau cauți o soluție mai robustă pe termen lung.</p>

<h2>Costuri și ROI</h2>
<p>Un robot RPA costă între 5.000-15.000 EUR implementat, dar poate prelua echivalentul a 3-5 angajați full-time în sarcini repetitive. ROI-ul tipic se atinge în 6-18 luni.</p>`,
      imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80',
      published: true,
      featured: false,
      readingTime: 6,
      tags: ['RPA', 'automatizare', 'tehnologie'],
      categorySlug: 'automatizare',
    },
    {
      title: 'Cum să convingi echipa să adopte noi tehnologii: Ghid de change management',
      slug: 'change-management-adoptare-tehnologie-echipa',
      excerpt: 'Cea mai bună tehnologie eșuează dacă echipa nu o adoptă. Descoperă strategii dovedite pentru a gestiona rezistența la schimbare.',
      content: `<h2>De ce eșuează proiectele de digitalizare?</h2>
<p>Statisticile sunt dure: 70% din proiectele de transformare digitală eșuează. Și nu din cauza tehnologiei — ci din cauza oamenilor. Rezistența la schimbare este cel mai mare obstacol în digitalizare.</p>

<h2>Înțelege motivele rezistenței</h2>
<p>Oamenii nu rezistă schimbării în sine — rezistă la pierdere. Pierderea rutinei, a certitudinii, a sentimentului de competență. Dacă îi ajuți să înțeleagă că nu pierd nimic, ci câștigă, rezistența scade dramatic.</p>

<h2>Strategia 1: Implică echipa de la început</h2>
<p>Nu anunța implementarea — consultă echipa înainte. Ce probleme au? Ce ar dori să fie mai simplu? Când oamenii simt că au contribuit la decizie, adoptă soluția mult mai ușor.</p>

<h2>Strategia 2: Identifică campionii interni</h2>
<p>În orice echipă există 1-2 persoane deschise la nou care pot deveni "campioni" ai schimbării. Instruiește-i primii și lasă-i să îi convingă pe ceilalți. Peer-to-peer influence funcționează mai bine decât orice training formal.</p>

<h2>Strategia 3: Celebrează victoriile mici</h2>
<p>Nu așteptați transformarea completă pentru a sărbători. Anunță fiecare milestone, oricât de mic. "Prima săptămână fără print-uri" sau "100 de documente procesate automat" sunt ocazii de celebrare.</p>

<h2>Strategia 4: Training continuu, nu one-time</h2>
<p>Un training de 2 ore la implementare nu este suficient. Planifică sesiuni regulate de 30 de minute pentru a aprofunda funcționalitățile și a răspunde la întrebări reale din teren.</p>`,
      imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
      published: true,
      featured: false,
      readingTime: 7,
      tags: ['change-management', 'echipa', 'leadership', 'strategie'],
      categorySlug: 'strategie',
    },
  ];

  for (const post of posts) {
    const existing = await prisma.post.findUnique({ where: { slug: post.slug } });
    if (!existing) {
      await prisma.post.create({
        data: {
          title: post.title,
          slug: post.slug,
          content: post.content,
          excerpt: post.excerpt,
          imageUrl: post.imageUrl,
          published: post.published,
          featured: post.featured,
          readingTime: post.readingTime,
          tags: post.tags,
          categoryId: createdCategories[post.categorySlug] || null,
          authorId: adminUser.id,
        },
      });
      console.log('Created post:', post.title);
    } else {
      console.log('Post already exists:', post.slug);
    }
  }

  // Update category article counts
  for (const [slug, id] of Object.entries(createdCategories)) {
    const count = await prisma.post.count({ where: { categoryId: id, published: true } });
    await prisma.category.update({ where: { id }, data: { articleCount: count } });
  }

  console.log('\nDone! Blog seeded successfully.');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
