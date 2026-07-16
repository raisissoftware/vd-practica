import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";

// GET /api/admin/questionnaires/[id]/questions
export async function GET(
  _req: Request,
  { params }: { params: { id: string } },
) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN")
    return new Response("Unauthorized", { status: 401 });

  const questions = await prisma.question.findMany({
    where: { questionnaireId: params.id },
    orderBy: { order: "asc" },
  });

  return NextResponse.json(
    questions.map((q) => ({
      ...q,
      options: q.options ? (q.options as string[]) : null,
      validations: q.validations ?? null,
    })),
  );
}

// POST /api/admin/questionnaires/[id]/questions
// Body: { questions: QuestionPayload[] }
// Full replace — deletes removed questions, upserts the rest
export async function POST(
  req: Request,
  { params }: { params: { id: string } },
) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN")
    return new Response("Unauthorized", { status: 401 });

  const body = await req.json();
  const incoming: any[] = body.questions ?? [];

  // Validate questionnaire exists
  const questionnaire = await prisma.questionnaire.findUnique({
    where: { id: params.id },
    select: { id: true },
  });
  if (!questionnaire)
    return new Response("Questionnaire not found", { status: 404 });

  // Run in transaction
  const result = await prisma.$transaction(async (tx) => {
    const incomingIds = incoming
      .filter((q) => q.id && !q.id.startsWith("new_"))
      .map((q) => q.id);

    // Delete questions that are no longer in the payload
    await tx.question.deleteMany({
      where: {
        questionnaireId: params.id,
        id: { notIn: incomingIds },
      },
    });

    // Upsert each question
    const saved: { id: string; type: string; text: string; options: any; validations: any; required: boolean; order: number; questionnaireId: string; createdAt: Date; updatedAt: Date }[] = [];
    for (const q of incoming) {
      const isNew = !q.id || q.id.startsWith("new_");
      if (isNew) {
        const created = await tx.question.create({
          data: {
            questionnaireId: params.id,
            type: q.type ?? "TEXT",
            text: q.text ?? "",
            options: q.options ?? undefined,
            validations: q.validations ?? undefined,
            required: q.required ?? false,
            order: q.order ?? 0,
            spiderCategory: q.spiderCategory ?? null,
            spiderScoreContribution: q.spiderScoreContribution !== undefined && q.spiderScoreContribution !== null ? parseInt(q.spiderScoreContribution) : null,
            spiderAxisLabel: q.spiderAxisLabel ?? null,
          },
        });
        saved.push(created);
      } else {
        const updated = await tx.question.update({
          where: { id: q.id },
          data: {
            type: q.type,
            text: q.text,
            options: q.options ?? undefined,
            validations: q.validations ?? undefined,
            required: q.required ?? false,
            order: q.order ?? 0,
            spiderCategory: q.spiderCategory ?? null,
            spiderScoreContribution: q.spiderScoreContribution !== undefined && q.spiderScoreContribution !== null ? parseInt(q.spiderScoreContribution) : null,
            spiderAxisLabel: q.spiderAxisLabel ?? null,
          },
        });
        saved.push(updated);
      }
    }

    return saved;
  });

  return NextResponse.json(result, { status: 200 });
}
