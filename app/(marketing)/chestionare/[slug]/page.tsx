import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import PublicRenderer from "@/components/questionnaire/PublicRenderer";
import { HrEvaluareClient } from "@/components/hr-evaluare/HrEvaluareClient";
import { getCurrentUser } from "@/lib/session";
import type { Metadata } from "next";

export const revalidate = 0;

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = params;
  const dbSlug =
    slug === "hr" ? "evaluare-maturitate-hr" :
    slug === "workforce" ? "evaluare-planificare-hr" :
    slug === "recrutare" ? "evaluare-recrutare-hr" :
    slug === "performanta" ? "evaluare-performanta-hr" :
    slug === "dezvoltare" ? "evaluare-dezvoltare-hr" :
    slug === "experienta" ? "evaluare-experienta-hr" :
    slug === "digitalizare" ? "evaluare-digitalizare-hr" :
    slug === "compliance" ? "evaluare-compliance-hr" :
    slug;
  const q = await prisma.questionnaire.findUnique({ where: { slug: dbSlug } });
  if (!q) return { title: "Chestionar | VreauDigitalizare" };
  return {
    title: `${q.title} | VreauDigitalizare`,
    description:
      q.description ??
      "Completează chestionarul și primești recomandări personalizate.",
  };
}

async function getQuestionnaire(slug: string) {
  const user = await getCurrentUser();
  const isAdminOrEditor = user && (user.role === "ADMIN" || user.role === "EDITOR");

  let questionnaire = await prisma.questionnaire.findUnique({
    where: {
      slug,
      ...(!isAdminOrEditor && { status: "PUBLISHED" }),
    },
    include: {
      questions: {
        orderBy: { order: "asc" },
        include: {
          ruleGroups: {
            include: { conditions: true },
          },
        },
      },
    },
  });

  // Seed on the fly if missing (guarantees dynamic availability without manual page visit sequence issues)
  if (!questionnaire && slug === "evaluare-maturitate-digitala") {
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
          text: "Cât timp alocă echipa ta zilnic pentru task-uri manuale și introducere de date?",
          options: [
            { label: "Mai puțin de 1 oră", value: 5 },
            { label: "Între 1 și 3 ore", value: 3 },
            { label: "Mai mult de 3 ore", value: 1 },
            { label: "Nu știu exact", value: 2 }
          ],
          required: true,
          order: 1,
        },
        {
          type: "SINGLE_CHOICE",
          text: "Care este principalul domeniu de activitate al companiei tale?",
          options: [
            { label: "Servicii", value: 3 },
            { label: "Comerț / Retail", value: 3 },
            { label: "Producție", value: 2 },
            { label: "Construcții", value: 1 },
            { label: "Horeca", value: 1 },
            { label: "Altul", value: 2 }
          ],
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
          options: [
            { label: "Excel / Spreadsheet", value: 1 },
            { label: "CRM dedicat (ex: HubSpot, Salesforce, Pipedrive)", value: 5 },
            { label: "Agendă fizică / Notițe pe hârtie", value: 0 },
            { label: "Email / WhatsApp", value: 2 },
            { label: "Niciunul / Nu avem un flux organizat", value: 0 }
          ],
          required: true,
          order: 4,
        },
        {
          type: "SINGLE_CHOICE",
          text: "Cum gestionați în prezent documentele, contractele și facturile companiei?",
          options: [
            { label: "Fizic (pe hârtie, în dosare și bibliorafturi)", value: 0 },
            { label: "Stocare în Cloud (Google Drive, Dropbox, OneDrive)", value: 3 },
            { label: "Server local partajat în rețea (Shared Folder / NAS)", value: 2 },
            { label: "Sistem dedicat de Document Management (DMS / ERP)", value: 5 }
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
          options: [
            { label: "Sub 1.000 EUR", value: 1 },
            { label: "1.000 - 5.000 EUR", value: 3 },
            { label: "5.000 - 15.000 EUR", value: 4 },
            { label: "Peste 15.000 EUR", value: 5 }
          ],
          required: true,
          order: 7,
        },
      ];

      await Promise.all(
        questionsToCreate.map((q) =>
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
          questions: {
            orderBy: { order: "asc" },
            include: {
              ruleGroups: {
                include: { conditions: true },
              },
            },
          },
        },
      });
    });
  }

  if (!questionnaire) return null;

  return {
    id: questionnaire.id,
    slug: questionnaire.slug,
    title: questionnaire.title,
    description: questionnaire.description,
    questions: questionnaire.questions.map((q) => ({
      id: q.id,
      type: q.type as "TEXT" | "SINGLE_CHOICE" | "MULTIPLE_CHOICE" | "RATING",
      text: q.text,
      options: q.options ? (q.options as unknown as string[]) : null,
      required: q.required,
      order: q.order,
      ruleGroups: q.ruleGroups.map((g) => ({
        id: g.id,
        questionId: g.questionId,
        logicOperator: g.logicOperator as "AND" | "OR",
        conditions: g.conditions.map((c) => ({
          id: c.id,
          ruleGroupId: c.ruleGroupId,
          sourceQuestionId: c.sourceQuestionId,
          operator: c.operator as any,
          value: c.value,
          valueSecondary: c.valueSecondary,
        })),
      })),
    })),
  };
}

export default async function ChestionarSlugPage({ params }: Props) {
  const { slug } = params;

  if (slug === "hr" || slug === "evaluare-maturitate-hr") {
    return (
      <>
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#F7B44A]/30 to-transparent" />
        <div className="relative min-h-[80vh] flex items-center justify-center py-12 overflow-hidden bg-[#FFF9F1]">
          <div className="absolute -left-40 top-1/4 h-[400px] w-[400px] rounded-full bg-[#F7B44A]/5 blur-[120px] -z-10" />
          <div className="absolute -right-40 bottom-1/4 h-[400px] w-[400px] rounded-full bg-[#7FA34A]/5 blur-[120px] -z-10" />
          <HrEvaluareClient type="governance" />
        </div>
      </>
    );
  }

  if (slug === "workforce" || slug === "evaluare-planificare-hr") {
    return (
      <>
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#F7B44A]/30 to-transparent" />
        <div className="relative min-h-[80vh] flex items-center justify-center py-12 overflow-hidden bg-[#FFF9F1]">
          <div className="absolute -left-40 top-1/4 h-[400px] w-[400px] rounded-full bg-[#F7B44A]/5 blur-[120px] -z-10" />
          <div className="absolute -right-40 bottom-1/4 h-[400px] w-[400px] rounded-full bg-[#7FA34A]/5 blur-[120px] -z-10" />
          <HrEvaluareClient type="workforce" />
        </div>
      </>
    );
  }

  if (slug === "recrutare" || slug === "evaluare-recrutare-hr") {
    return (
      <>
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#F7B44A]/30 to-transparent" />
        <div className="relative min-h-[80vh] flex items-center justify-center py-12 overflow-hidden bg-[#FFF9F1]">
          <div className="absolute -left-40 top-1/4 h-[400px] w-[400px] rounded-full bg-[#F7B44A]/5 blur-[120px] -z-10" />
          <div className="absolute -right-40 bottom-1/4 h-[400px] w-[400px] rounded-full bg-[#7FA34A]/5 blur-[120px] -z-10" />
          <HrEvaluareClient type="recruitment" />
        </div>
      </>
    );
  }

  if (slug === "performanta" || slug === "evaluare-performanta-hr") {
    return (
      <>
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#F7B44A]/30 to-transparent" />
        <div className="relative min-h-[80vh] flex items-center justify-center py-12 overflow-hidden bg-[#FFF9F1]">
          <div className="absolute -left-40 top-1/4 h-[400px] w-[400px] rounded-full bg-[#F7B44A]/5 blur-[120px] -z-10" />
          <div className="absolute -right-40 bottom-1/4 h-[400px] w-[400px] rounded-full bg-[#7FA34A]/5 blur-[120px] -z-10" />
          <HrEvaluareClient type="performance" />
        </div>
      </>
    );
  }

  if (slug === "dezvoltare" || slug === "evaluare-dezvoltare-hr") {
    return (
      <>
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#F7B44A]/30 to-transparent" />
        <div className="relative min-h-[80vh] flex items-center justify-center py-12 overflow-hidden bg-[#FFF9F1]">
          <div className="absolute -left-40 top-1/4 h-[400px] w-[400px] rounded-full bg-[#F7B44A]/5 blur-[120px] -z-10" />
          <div className="absolute -right-40 bottom-1/4 h-[400px] w-[400px] rounded-full bg-[#7FA34A]/5 blur-[120px] -z-10" />
          <HrEvaluareClient type="learning" />
        </div>
      </>
    );
  }

  if (slug === "experienta" || slug === "evaluare-experienta-hr") {
    return (
      <>
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#F7B44A]/30 to-transparent" />
        <div className="relative min-h-[80vh] flex items-center justify-center py-12 overflow-hidden bg-[#FFF9F1]">
          <div className="absolute -left-40 top-1/4 h-[400px] w-[400px] rounded-full bg-[#F7B44A]/5 blur-[120px] -z-10" />
          <div className="absolute -right-40 bottom-1/4 h-[400px] w-[400px] rounded-full bg-[#7FA34A]/5 blur-[120px] -z-10" />
          <HrEvaluareClient type="experience" />
        </div>
      </>
    );
  }

  if (slug === "digitalizare" || slug === "evaluare-digitalizare-hr") {
    return (
      <>
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#F7B44A]/30 to-transparent" />
        <div className="relative min-h-[80vh] flex items-center justify-center py-12 overflow-hidden bg-[#FFF9F1]">
          <div className="absolute -left-40 top-1/4 h-[400px] w-[400px] rounded-full bg-[#F7B44A]/5 blur-[120px] -z-10" />
          <div className="absolute -right-40 bottom-1/4 h-[400px] w-[400px] rounded-full bg-[#7FA34A]/5 blur-[120px] -z-10" />
          <HrEvaluareClient type="digitalization" />
        </div>
      </>
    );
  }

  if (slug === "compliance" || slug === "evaluare-compliance-hr") {
    return (
      <>
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#F7B44A]/30 to-transparent" />
        <div className="relative min-h-[80vh] flex items-center justify-center py-12 overflow-hidden bg-[#FFF9F1]">
          <div className="absolute -left-40 top-1/4 h-[400px] w-[400px] rounded-full bg-[#F7B44A]/5 blur-[120px] -z-10" />
          <div className="absolute -right-40 bottom-1/4 h-[400px] w-[400px] rounded-full bg-[#7FA34A]/5 blur-[120px] -z-10" />
          <HrEvaluareClient type="compliance" />
        </div>
      </>
    );
  }

  const data = await getQuestionnaire(slug);

  if (!data) notFound();

  return (
    <>
      {/* Subtle top divider glow */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#F7B44A]/30 to-transparent" />

      {/* Questionnaire renderer */}
      <div className="relative min-h-[80vh] flex items-center justify-center py-12 overflow-hidden bg-[#FFF9F1]">
        {/* Background glows */}
        <div className="absolute -left-40 top-1/4 h-[400px] w-[400px] rounded-full bg-[#F7B44A]/5 blur-[120px] -z-10" />
        <div className="absolute -right-40 bottom-1/4 h-[400px] w-[400px] rounded-full bg-[#7FA34A]/5 blur-[120px] -z-10" />

        <PublicRenderer data={data} />
      </div>
    </>
  );
}
