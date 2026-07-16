const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const slug = "evaluare-maturitate-digitala";

    let questionnaire = await prisma.questionnaire.findUnique({
        where: { slug }
    });

    if (!questionnaire) {
        questionnaire = await prisma.$transaction(async (tx) => {
            const newQuestionnaire = await tx.questionnaire.create({
                data: {
                    slug,
                    title: "Evaluare Maturitate Digitală",
                    description: "Află în doar 3 minute care este nivelul actual de digitalizare al companiei tale și primește recomandări personalizate pentru eficientizarea proceselor.",
                    status: "PUBLISHED",
                },
            });

            const questionsToCreate = [
                {
                    type: "SINGLE_CHOICE",
                    text: "Care este principalul domeniu de activitate al companiei tale?",
                    options: ["Servicii", "Comerț / Retail", "Producție", "Construcții", "Horeca", "Altul"],
                    required: true,
                    order: 1,
                },
                {
                    type: "RATING",
                    text: "Pe o scară de la 1 la 5, cât de digitalizate sunt procesele interne ale companiei în prezent? (1 = complet manual/hârtie, 5 = complet automatizat)",
                    options: null,
                    required: true,
                    order: 2,
                },
                {
                    type: "MULTIPLE_CHOICE",
                    text: "Ce instrumente folosiți în prezent pentru managementul clienților (CRM) și vânzări? (Alegeți toate opțiunile aplicabile)",
                    options: ["Excel / Spreadsheet", "CRM dedicat (ex: HubSpot, Salesforce, Pipedrive)", "Agendă fizică / Notițe pe hârtie", "Email / WhatsApp", "Niciunul / Nu avem un flux organizat"],
                    required: true,
                    order: 3,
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
                    order: 4,
                },
                {
                    type: "TEXT",
                    text: "Care este principalul blocaj sau provocare în implementarea noilor tehnologii în compania ta?",
                    options: null,
                    required: false,
                    order: 5,
                },
                {
                    type: "SINGLE_CHOICE",
                    text: "Care este bugetul estimativ pe care compania l-ar putea aloca pentru digitalizare în următoarele 6 luni?",
                    options: ["Sub 1.000 EUR", "1.000 - 5.000 EUR", "5.000 - 15.000 EUR", "Peste 15.000 EUR"],
                    required: true,
                    order: 6,
                },
            ];

            await Promise.all(
                questionsToCreate.map((q) =>
                    tx.question.create({
                        data: {
                            questionnaireId: newQuestionnaire.id,
                            type: q.type,
                            text: q.text,
                            options: q.options ? q.options : undefined,
                            required: q.required,
                            order: q.order,
                        },
                    })
                )
            );

            return newQuestionnaire;
        });
        console.log("Seeded questionnaire:", questionnaire.slug);
    } else {
        console.log("Questionnaire already exists.");
    }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
