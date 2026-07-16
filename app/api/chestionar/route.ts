import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { generateAiRecommendations } from "@/lib/ai-recommendations";

// Category-based recommendations for spider-chart questionnaires (RO + EN keys).
const CATEGORY_RECS: Record<string, string> = {
    "Infrastructură": "Investește într-o infrastructură cloud scalabilă și centralizează administrarea sistemelor pentru a reduce costurile și timpii de nefuncționare.",
    "Securitate": "Activează autentificarea în doi pași (2FA/MFA) pe toate conturile critice și organizează sesiuni periodice de conștientizare a securității pentru angajați.",
    "Automatizare": "Identifică procesele repetitive și automatizează-le cu instrumente precum Zapier, Make sau Power Automate — poți economisi zeci de ore în fiecare lună.",
    "Competențe Digitale": "Oferă echipei traininguri pe instrumentele digitale și adoptă o platformă modernă de colaborare pentru a crește productivitatea.",
    "Date & Analiză": "Centralizează datele companiei și construiește dashboard-uri pentru decizii bazate pe date, nu pe intuiție.",
    // English fallbacks for the legacy assessment
    "Infrastructure": "Investește într-o infrastructură cloud scalabilă și administrată centralizat pentru fiabilitate și costuri mai mici.",
    "Cybersecurity": "Întărește securitatea prin autentificare în doi pași și traininguri periodice de conștientizare pentru angajați.",
    "Automation": "Automatizează fluxurile repetitive cu instrumente moderne pentru a elibera timp prețios din echipă.",
    "Digital Skills": "Investește în competențele digitale ale echipei și în platforme moderne de colaborare.",
    "Data Management": "Centralizează datele și folosește dashboard-uri de analiză pentru decizii mai bune.",
};

// Existing Romanian digital maturity questionnaire questions
const expectedQuestions = [
    {
        type: "SINGLE_CHOICE",
        text: "Cât timp alocă echipa ta zilnic pentru task-uri manuale și introducere de date?",
        options: ["Mai puțin de 1 oră", "Între 1 și 3 ore", "Mai mult de 3 ore", "Nu știu exact"],
        required: true,
        order: 1,
    },
    {
        type: "SINGLE_CHOICE",
        text: "Care este principalul domeniu de activitate al companiei tale?",
        options: ["Servicii", "Comerț / Retail", "Producție", "Construcții", "Horeca", "Altul"],
        required: true,
        order: 2,
    },
    {
        type: "RATING",
        text: "Pe o scară de la 1 la 5, cât de digitalizate sunt procesele interne ale companiei în prezent? (1 = complet manual/hârtie, 5 = complet automatizat)",
        options: null,
        required: true,
        order: 3,
    },
    {
        type: "MULTIPLE_CHOICE",
        text: "Ce instrumente folosiți în prezent pentru managementul clienților (CRM) și vânzări? (Alegeți toate opțiunile aplicabile)",
        options: ["Excel / Spreadsheet", "CRM dedicat (ex: HubSpot, Salesforce, Pipedrive)", "Agendă fizică / Notițe pe hârtie", "Email / WhatsApp", "Niciunul / Nu avem un flux organizat"],
        required: true,
        order: 4,
    },
    {
        type: "SINGLE_CHOICE",
        text: "Cum gestionați în prezent documentele, contractele și facturile companiei?",
        options: [
            "Fizic (pe hârtie, în dosare și bibliorafturi)",
            "Stocare în Cloud (Google Drive, Dropbox, OneDrive)",
            "Server local partajat în rețea (Shared Folder / NAS)",
            "Sistem dedicat de Document Management (DMS / ERP)",
        ],
        required: true,
        order: 5,
    },
    {
        type: "TEXT",
        text: "Care este principalul blocaj sau provocare în implementarea noilor tehnologii în compania ta?",
        options: null,
        required: false,
        order: 6,
    },
    {
        type: "SINGLE_CHOICE",
        text: "Care este bugetul estimativ pe care compania l-ar putea aloca pentru digitalizare în următoarele 6 luni?",
        options: ["Sub 1.000 EUR", "1.000 - 5.000 EUR", "5.000 - 15.000 EUR", "Peste 15.000 EUR"],
        required: true,
        order: 7,
    },
];

// New optional questionnaire with Spider Chart results
const digitalMaturityQuestions = [
    {
        type: "SINGLE_CHOICE",
        text: "Does your company use cloud infrastructure?",
        options: ["Never", "Rarely", "Sometimes", "Often", "Always"],
        required: true,
        order: 1,
        spiderCategory: "Infrastructure",
        spiderAxisLabel: "Cloud",
        spiderScoreContribution: 5,
    },
    {
        type: "SINGLE_CHOICE",
        text: "Are your systems centrally managed?",
        options: ["Never", "Rarely", "Sometimes", "Often", "Always"],
        required: true,
        order: 2,
        spiderCategory: "Infrastructure",
        spiderAxisLabel: "Management",
        spiderScoreContribution: 5,
    },
    {
        type: "SINGLE_CHOICE",
        text: "Do you use MFA authentication?",
        options: ["Never", "Rarely", "Sometimes", "Often", "Always"],
        required: true,
        order: 3,
        spiderCategory: "Cybersecurity",
        spiderAxisLabel: "MFA",
        spiderScoreContribution: 5,
    },
    {
        type: "SINGLE_CHOICE",
        text: "Are employees trained in cybersecurity awareness?",
        options: ["Never", "Rarely", "Sometimes", "Often", "Always"],
        required: true,
        order: 4,
        spiderCategory: "Cybersecurity",
        spiderAxisLabel: "Training",
        spiderScoreContribution: 5,
    },
    {
        type: "SINGLE_CHOICE",
        text: "Are repetitive processes automated?",
        options: ["Never", "Rarely", "Sometimes", "Often", "Always"],
        required: true,
        order: 5,
        spiderCategory: "Automation",
        spiderAxisLabel: "Repetitive",
        spiderScoreContribution: 5,
    },
    {
        type: "SINGLE_CHOICE",
        text: "Do you use workflow automation tools?",
        options: ["Never", "Rarely", "Sometimes", "Often", "Always"],
        required: true,
        order: 6,
        spiderCategory: "Automation",
        spiderAxisLabel: "Tools",
        spiderScoreContribution: 5,
    },
    {
        type: "SINGLE_CHOICE",
        text: "Are employees trained in digital tools?",
        options: ["Never", "Rarely", "Sometimes", "Often", "Always"],
        required: true,
        order: 7,
        spiderCategory: "Digital Skills",
        spiderAxisLabel: "Skills",
        spiderScoreContribution: 5,
    },
    {
        type: "SINGLE_CHOICE",
        text: "Do teams collaborate using modern platforms?",
        options: ["Never", "Rarely", "Sometimes", "Often", "Always"],
        required: true,
        order: 8,
        spiderCategory: "Digital Skills",
        spiderAxisLabel: "Collaboration",
        spiderScoreContribution: 5,
    },
    {
        type: "SINGLE_CHOICE",
        text: "Is company data centralized?",
        options: ["Never", "Rarely", "Sometimes", "Often", "Always"],
        required: true,
        order: 9,
        spiderCategory: "Data Management",
        spiderAxisLabel: "Centralization",
        spiderScoreContribution: 5,
    },
    {
        type: "SINGLE_CHOICE",
        text: "Do you use analytics dashboards?",
        options: ["Never", "Rarely", "Sometimes", "Often", "Always"],
        required: true,
        order: 10,
        spiderCategory: "Data Management",
        spiderAxisLabel: "Analytics",
        spiderScoreContribution: 5,
    },
];

async function seedQuestionnaire(slug: string) {
    if (slug === "evaluare-maturitate-digitala") {
        return await prisma.$transaction(async (tx) => {
            const newQuestionnaire = await tx.questionnaire.create({
                data: {
                    slug,
                    title: "Evaluare Maturitate Digitală",
                    description: "Află în doar 3 minute care este nivelul actual de digitalizare al companiei tale și primește recomandări personalizate pentru eficientizarea proceselor.",
                    status: "PUBLISHED",
                    showSpiderChart: false,
                },
            });

            await Promise.all(
                expectedQuestions.map((q) =>
                    tx.question.create({
                        data: {
                            questionnaireId: newQuestionnaire.id,
                            type: q.type,
                            text: q.text,
                            options: q.options ? (q.options as any) : undefined,
                            required: q.required,
                            order: q.order,
                        },
                    })
                )
            );

            return tx.questionnaire.findUniqueOrThrow({
                where: { id: newQuestionnaire.id },
                include: {
                    questions: { orderBy: { order: "asc" } },
                },
            });
        });
    } else if (slug === "digital-maturity-assessment") {
        return await prisma.$transaction(async (tx) => {
            const newQuestionnaire = await tx.questionnaire.create({
                data: {
                    slug,
                    title: "Digital Maturity Assessment",
                    description: "Evaluate the digital maturity level of an organization and see a visual spider chart breakdown.",
                    status: "PUBLISHED",
                    showSpiderChart: true,
                },
            });

            await Promise.all(
                digitalMaturityQuestions.map((q) =>
                    tx.question.create({
                        data: {
                            questionnaireId: newQuestionnaire.id,
                            type: q.type,
                            text: q.text,
                            options: q.options ? (q.options as any) : undefined,
                            required: q.required,
                            order: q.order,
                            spiderCategory: q.spiderCategory,
                            spiderAxisLabel: q.spiderAxisLabel,
                            spiderScoreContribution: q.spiderScoreContribution,
                        },
                    })
                )
            );

            return tx.questionnaire.findUniqueOrThrow({
                where: { id: newQuestionnaire.id },
                include: {
                    questions: { orderBy: { order: "asc" } },
                },
            });
        });
    }
    return null;
}

// GET: Fetch a questionnaire by slug
export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const slug = searchParams.get("slug") || "evaluare-maturitate-digitala";

        // 1. Search for existing questionnaire
        let questionnaire = await prisma.questionnaire.findUnique({
            where: { slug },
            include: {
                questions: {
                    orderBy: { order: "asc" },
                },
            },
        });

        // 2. If it does not exist, seed it automatically
        if (!questionnaire) {
            const seeded = await seedQuestionnaire(slug);
            if (!seeded) {
                return new Response("Chestionarul nu a fost găsit.", { status: 404 });
            }
            questionnaire = seeded;
        }

        // Standardize JSON options parsing for UI consumption
        const formattedQuestions = questionnaire.questions.map((q) => ({
            ...q,
            options: q.options ? (q.options as any as string[]) : null,
        }));

        return NextResponse.json({
            id: questionnaire.id,
            slug: questionnaire.slug,
            title: questionnaire.title,
            description: questionnaire.description,
            status: questionnaire.status,
            showSpiderChart: questionnaire.showSpiderChart,
            questions: formattedQuestions,
        });
    } catch (error) {
        console.error("[CHESTIONAR_GET_ERROR]", error);
        return new Response("A apărut o eroare la încărcarea chestionarului.", { status: 500 });
    }
}

// POST: Capture Lead contact info + Questionnaire answers, calculate results
export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, email, phone, source, questionnaireId, responses } = body;

        // 1. Validation
        if (!name || !email || !questionnaireId || !responses) {
            return new Response("Numele, emailul și răspunsurile sunt obligatorii.", { status: 400 });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return new Response("Adresa de email nu este validă.", { status: 400 });
        }

        // 2. Fetch questionnaire and questions to match and validate answers
        const questionnaire = await prisma.questionnaire.findUnique({
            where: { id: questionnaireId },
            include: {
                questions: true,
            },
        });

        if (!questionnaire || questionnaire.questions.length === 0) {
            return new Response("Chestionarul specificat nu are întrebări asociate.", { status: 404 });
        }

        const questions = questionnaire.questions;

        // 3. Save Lead + Responses inside a Prisma Transaction
        const lead = await prisma.$transaction(async (tx) => {
            const newLead = await tx.lead.create({
                data: {
                    name,
                    email,
                    phone: phone || null,
                    source: source || "questionnaire",
                    questionnaireId,
                },
            });

            // Save each response answer
            const answerPromises = Object.entries(responses).map(([questionId, value]) => {
                // Double-check if the question exists
                const questionExists = questions.some((q) => q.id === questionId);
                if (!questionExists) return Promise.resolve();

                return tx.responseAnswer.create({
                    data: {
                        leadId: newLead.id,
                        questionId,
                        answer: JSON.stringify(value),
                    },
                });
            });

            await Promise.all(answerPromises);
            return newLead;
        });

        // 4. Calculate Spider Chart / Radar Chart Scoring if enabled
        const showSpiderChart = questionnaire.showSpiderChart;
        let spiderChartData: any[] = [];
        let overallMaturityScore = 0;
        let computedLevel = "Beginner";
        let computedTitle = "Procese în stadiul incipient";
        let computedDescription = "";

        if (showSpiderChart) {
            const categoryScores: Record<string, { total: number; count: number }> = {};

            questions.forEach((q) => {
                if (!q.spiderCategory) return;
                const answerVal = responses[q.id];
                if (answerVal === undefined || answerVal === null) return;

                let score = 0;
                const optionMapping: Record<string, number> = {
                    "never": 1,
                    "rarely": 2,
                    "sometimes": 3,
                    "often": 4,
                    "always": 5,
                };

                const cleanAns = String(answerVal).trim().toLowerCase();
                if (q.type === "RATING") {
                    score = Number(answerVal);
                } else if (optionMapping[cleanAns] !== undefined) {
                    score = optionMapping[cleanAns];
                } else {
                    const parsedNum = Number(answerVal);
                    if (!isNaN(parsedNum)) {
                        score = parsedNum;
                    } else if (q.options) {
                        const opts = q.options as string[];
                        const idx = opts.findIndex(o => o.toLowerCase().trim() === cleanAns);
                        if (idx !== -1) {
                            score = Math.round(1 + (idx / (opts.length - 1)) * 4);
                        }
                    }
                }

                if (score > 0) {
                    const cat = q.spiderCategory;
                    if (!categoryScores[cat]) {
                        categoryScores[cat] = { total: 0, count: 0 };
                    }
                    categoryScores[cat].total += score;
                    categoryScores[cat].count += 1;
                }
            });

            // Normalize scores to 0-100%
            let totalNormalized = 0;
            let categoriesCount = 0;

            spiderChartData = Object.entries(categoryScores).map(([category, data]) => {
                const averageVal = data.count > 0 ? (data.total / data.count) : 0;
                // Normalize 1-5 scale to percentage (1 -> 20%, 5 -> 100%)
                const percentage = Math.round((averageVal / 5) * 100);
                totalNormalized += percentage;
                categoriesCount++;
                return {
                    subject: category,
                    A: percentage,
                    fullMark: 100,
                };
            });

            overallMaturityScore = categoriesCount > 0 ? Math.round(totalNormalized / categoriesCount) : 0;

            if (overallMaturityScore <= 25) {
                computedLevel = "Începător";
                computedTitle = "Digitalizare Incipientă";
                computedDescription = "Compania ta se află la începutul călătoriei de transformare digitală. Majoritatea proceselor sunt manuale și izolate, cu oportunități mari de eficientizare.";
            } else if (overallMaturityScore <= 50) {
                computedLevel = "În Dezvoltare";
                computedTitle = "În Curs de Digitalizare";
                computedDescription = "Compania ta a adoptat instrumente digitale de bază, însă integrarea proceselor și automatizarea sunt încă limitate. Există spațiu clar de creștere.";
            } else if (overallMaturityScore <= 75) {
                computedLevel = "Avansat";
                computedTitle = "Digitalizare Avansată";
                computedDescription = "Felicitări! Compania ta are fluxuri digitale bine integrate, platforme moderne și procese cheie automatizate. Ești pe drumul cel bun.";
            } else {
                computedLevel = "Expert";
                computedTitle = "Lider Digital";
                computedDescription = "Excelent! Ești un lider digital. Inovația, automatizarea end-to-end și optimizarea bazată pe date sunt integrate complet în operațiunile tale.";
            }
        }

        // 5. Classic Scoring & Recommendations (as fallback or for default questionnaire)
        let scoreProcesses = 0;
        let scoreCRM = 0;
        let scoreDocs = 0;

        const recommendations: string[] = [];

        // Analyze answers to calculate maturity level
        questions.forEach((q) => {
            const answerVal = responses[q.id];
            if (answerVal === undefined || answerVal === null) return;

            // Question order 1: Manual tasks daily allocation time
            if (q.order === 1) {
                const textAnswer = String(answerVal).toLowerCase();
                if (textAnswer.includes("mai mult de 3 ore")) {
                    recommendations.push(
                        "Echipa ta pierde mai mult de 3 ore zilnic cu task-uri manuale. Automatizarea introducerii datelor și sincronizarea sistemelor ar putea reduce acest timp cu peste 80%."
                    );
                } else if (textAnswer.includes("între 1 și 3 ore")) {
                    recommendations.push(
                        "Alocarea a 1-3 ore zilnic pentru sarcini manuale reprezintă un cost ascuns semnificativ. Implementarea unor fluxuri automate simple de import/export poate economisi zile întregi de muncă în fiecare lună."
                    );
                }
            }

            // Question order 3: Digital Processes Rating
            if (q.order === 3) {
                const rating = Number(answerVal);
                if (!isNaN(rating)) {
                    scoreProcesses = (rating - 1) * 25;
                }

                if (rating <= 2) {
                    recommendations.push(
                        "Automatizarea proceselor zilnice repetitive (cum ar fi trimiterea automată de confirmări prin email sau facturare automată) îți poate elibera până la 10 ore pe săptămână."
                    );
                }
            }

            // Question order 4: CRM tools (Multiple choice)
            if (q.order === 4) {
                const selected = Array.isArray(answerVal) ? answerVal : [answerVal];
                const hasDedicatedCRM = selected.some((s) => String(s).toLowerCase().includes("crm dedicat"));
                const hasExcel = selected.some((s) => String(s).toLowerCase().includes("excel"));
                const hasWhatsapp = selected.some((s) => String(s).toLowerCase().includes("email / whatsapp"));
                const hasNoneOrAgenda = selected.some(
                    (s) =>
                        String(s).toLowerCase().includes("niciunul") || String(s).toLowerCase().includes("agendă")
                );

                if (hasDedicatedCRM) {
                    scoreCRM = 100;
                } else if (hasExcel || hasWhatsapp) {
                    scoreCRM = 40;
                    recommendations.push(
                        "Centralizează-ți lead-urile într-un CRM modern (precum HubSpot sau Pipedrive). Folosirea foilor de calcul Excel sau a mesajelor WhatsApp crește riscul de a pierde clienți din cauza lipsei de urmărire structurată."
                    );
                } else if (hasNoneOrAgenda) {
                    scoreCRM = 0;
                    recommendations.push(
                        "Implementarea imediată a unui flux digital elementar de colectare a clienților potențiali este cel mai important pas pentru a-ți crește conversiile și a nu mai pierde contacte valoroase."
                    );
                } else {
                    scoreCRM = 30;
                }
            }

            // Question order 5: Document management (Single choice)
            if (q.order === 5) {
                const textAnswer = String(answerVal).toLowerCase();
                if (textAnswer.includes("sistem dedicat") || textAnswer.includes("dms") || textAnswer.includes("erp")) {
                    scoreDocs = 100;
                } else if (textAnswer.includes("cloud")) {
                    scoreDocs = 70;
                    recommendations.push(
                        "Stocarea în Cloud este un pas excelent, dar pentru eficiență maximă, stabilește șabloane standardizate de denumire a fișierelor și organizează folderele pe departamente, reducând timpul pierdut cu căutarea."
                    );
                } else if (textAnswer.includes("server local")) {
                    scoreDocs = 40;
                    recommendations.push(
                        "Mutarea pe o soluție Cloud securizată va îmbunătăți considerabil viteza de colaborare, permițând echipei tale să acceseze documentele de oriunde, inclusiv de pe mobil, fără restricțiile unui VPN sau server local."
                    );
                } else if (textAnswer.includes("fizic") || textAnswer.includes("hârtie")) {
                    scoreDocs = 0;
                    recommendations.push(
                        "Digitizarea documentelor fizice importante (ex: contracte, facturi) și arhivarea lor în Cloud va elimina riscul de pierdere a documentelor și va reduce timpul de căutare a informațiilor cu până la 85%."
                    );
                }
            }
        });

        const totalScore = Math.round(scoreProcesses * 0.35 + scoreCRM * 0.35 + scoreDocs * 0.3);

        let level = "Digitalizare Incipientă";
        let title = "Procese în principal manuale sau analogice";
        let description =
            "Compania ta se află în primele etape ale călătoriei digitale. Multe activități zilnice sunt încă dependente de hârtie sau procese manuale descentralizate, ceea ce poate duce la pierderi accidentale de date, erori umane și timp prețios irosit din partea echipei.";

        if (totalScore > 35 && totalScore <= 70) {
            level = "Digitalizare Medie";
            title = "Procese parțial digitalizate și instrumente instrumente fragmentate";
            description =
                "Compania ta folosește cu succes instrumente digitale de bază (cum ar fi stocarea în Cloud și comunicarea prin email/WhatsApp), însă fluxurile nu sunt complet integrate sau automatizate. Există oportunități majore de automatizare pentru a elimina sarcinile administrative repetitive.";
        } else if (totalScore > 70) {
            level = "Lider Digital";
            title = "Fluxuri integrate și mentalitate orientată spre tehnologie";
            description =
                "Felicitări! Compania ta are o bază digitală solidă. Folosești softuri dedicate și ai o deschidere mare spre inovație. Următorul pas este optimizarea fină prin inteligență artificială, integrări avansate API și rafinarea continuă a rapoartelor automate pentru a maximiza scalabilitatea.";
        }

        // Spider questionnaires: generate recommendations from the weakest categories.
        if (showSpiderChart) {
            recommendations.length = 0;
            const weak = [...spiderChartData]
                .filter((d) => d.A < 70)
                .sort((a, b) => a.A - b.A);
            weak.forEach((d) => {
                const rec = CATEGORY_RECS[d.subject];
                if (rec) recommendations.push(rec);
            });
            if (recommendations.length === 0) {
                recommendations.push(
                    "Felicitări! Ai un nivel digital echilibrat pe toate dimensiunile. Continuă optimizarea prin automatizări avansate și analiză de date pentru a-ți menține avantajul competitiv."
                );
            }
        }

        // Default recommendation if empty
        if (recommendations.length === 0) {
            recommendations.push(
                "Realizează un audit complet al proceselor interne pentru a identifica sarcinile manuale repetitive care pot fi automatizate."
            );
        }

        // Resolve final report values
        const finalScore = showSpiderChart ? overallMaturityScore : totalScore;
        const finalLevel = showSpiderChart ? computedLevel : level;
        const finalTitle = showSpiderChart ? computedTitle : title;
        const finalDescription = showSpiderChart ? computedDescription : description;

        // Try AI-generated recommendations (free Gemini tier if configured).
        // Falls back silently to the local recommendations computed above.
        let finalRecommendations = recommendations;
        let aiPowered = false;
        try {
            const answersForAi = questions
                .filter((q) => responses[q.id] !== undefined && responses[q.id] !== null && responses[q.id] !== "")
                .slice(0, 12)
                .map((q) => ({
                    question: q.text,
                    answer: Array.isArray(responses[q.id])
                        ? (responses[q.id] as any[]).join(", ")
                        : String(responses[q.id]),
                }));

            const aiRecs = await generateAiRecommendations({
                title: questionnaire.title,
                score: finalScore,
                level: finalLevel,
                categories: spiderChartData.map((d) => ({ subject: d.subject, value: d.A })),
                answers: answersForAi,
            });

            if (aiRecs && aiRecs.length > 0) {
                finalRecommendations = aiRecs;
                aiPowered = true;
            }
        } catch (e) {
            console.error("[CHESTIONAR_AI_ERROR]", e);
        }

        return NextResponse.json({
            success: true,
            leadId: lead.id,
            score: finalScore,
            level: finalLevel,
            title: finalTitle,
            description: finalDescription,
            recommendations: finalRecommendations,
            aiPowered,
            showSpiderChart,
            spiderChartData,
        });
    } catch (error) {
        console.error("[CHESTIONAR_POST_ERROR]", error);
        return new Response("A apărut o eroare la salvarea răspunsurilor.", { status: 500 });
    }
}