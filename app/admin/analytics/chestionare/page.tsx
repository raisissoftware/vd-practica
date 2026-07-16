import Link from "next/link";
import { Filter } from "lucide-react";
import { prisma } from "@/lib/db";
import { cn } from "@/lib/utils";
import {
  QuestionnaireFunnelClient,
  type FunnelStep,
} from "@/components/admin/questionnaire-funnel-client";

export const metadata = {
  title: "Funnel Chestionare – VreauDigitalizare",
};

export const dynamic = "force-dynamic";

interface PageProps {
  searchParams: { id?: string };
}

export default async function ChestionareFunnelPage({ searchParams }: PageProps) {
  // Toate chestionarele — publicate primele, apoi după titlu.
  const questionnaires = await prisma.questionnaire.findMany({
    orderBy: [{ status: "asc" }, { title: "asc" }],
    select: {
      id: true,
      title: true,
      slug: true,
      status: true,
      questions: {
        orderBy: { order: "asc" },
        select: { id: true, text: true, order: true },
      },
    },
  });

  // Publicate primele (findMany cu status asc pune ARCHIVED/DRAFT înaintea PUBLISHED
  // alfabetic, așa că sortăm explicit publicatele în față).
  const sorted = [...questionnaires].sort((a, b) => {
    const aPub = a.status === "PUBLISHED" ? 0 : 1;
    const bPub = b.status === "PUBLISHED" ? 0 : 1;
    if (aPub !== bPub) return aPub - bPub;
    return a.title.localeCompare(b.title, "ro");
  });

  // Chestionar selectat: din ?id= sau primul (publicat) din listă.
  const selected =
    sorted.find((q) => q.id === searchParams.id) ?? sorted[0] ?? null;

  // ─── Header + selector (întotdeauna vizibil) ─────────────────────────────────
  const header = (
    <div className="mb-5">
      <div className="mb-4 flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-500 text-white shadow-md shadow-violet-500/25">
          <Filter className="size-4" />
        </div>
        <div>
          <h1 className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 bg-clip-text text-[22px] font-bold text-transparent">
            Funnel &amp; abandon
          </h1>
          <p className="mt-0.5 text-[13px] text-slate-400">
            Câți vizitatori încep, cât de departe ajung și unde renunță
          </p>
        </div>
      </div>

      {/* Selector chestionare */}
      {sorted.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {sorted.map((q) => {
            const active = selected?.id === q.id;
            return (
              <Link
                key={q.id}
                href={`?id=${q.id}`}
                className={cn(
                  "flex items-center gap-2 rounded-xl border px-3 py-1.5 text-[12px] font-medium transition-all",
                  active
                    ? "border-transparent bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white shadow-sm shadow-violet-500/25"
                    : "border-slate-200/80 bg-white text-slate-600 shadow-sm hover:border-violet-300 hover:text-violet-600",
                )}
              >
                <span
                  className={cn(
                    "size-1.5 flex-shrink-0 rounded-full",
                    q.status === "PUBLISHED"
                      ? active
                        ? "bg-white"
                        : "bg-emerald-400"
                      : active
                        ? "bg-white/70"
                        : "bg-amber-400",
                  )}
                />
                <span className="max-w-[220px] truncate">{q.title}</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );

  // Niciun chestionar deloc în sistem.
  if (!selected) {
    return (
      <div
        className="min-h-full p-7"
        style={{ fontFamily: "'DM Sans', 'Inter', sans-serif" }}
      >
        {header}
        <div className="rounded-2xl border border-dashed border-slate-200/80 bg-white/60 px-6 py-16 text-center shadow-sm">
          <p className="text-[14px] font-semibold text-slate-600">
            Niciun chestionar disponibil
          </p>
          <p className="mt-1 text-[13px] text-slate-400">
            Creați un chestionar pentru a vedea funnel-ul de completare.
          </p>
        </div>
      </div>
    );
  }

  // ─── Interogări analytics pentru chestionarul selectat ───────────────────────
  const [shownEvents, abandonedEvents, completions] = await Promise.all([
    // Toate evenimentele QUESTION_SHOWN cu sesiune și întrebare.
    prisma.questionnaireAnalyticsEvent.findMany({
      where: {
        questionnaireId: selected.id,
        eventType: "QUESTION_SHOWN",
      },
      select: { questionId: true, sessionId: true },
    }),
    // Evenimente de abandon per întrebare.
    prisma.questionnaireAnalyticsEvent.findMany({
      where: {
        questionnaireId: selected.id,
        eventType: "QUESTIONNAIRE_ABANDONED",
      },
      select: { questionId: true },
    }),
    // Completări = lead-uri pentru acest chestionar.
    prisma.lead.count({ where: { questionnaireId: selected.id } }),
  ]);

  // Starts = sesiuni distincte care au orice QUESTION_SHOWN.
  const startSessions = Array.from(
    new Set(
      shownEvents
        .map((e) => e.sessionId)
        .filter((s): s is string => Boolean(s)),
    ),
  );
  const starts = startSessions.length;

  // Sesiuni distincte per întrebare (câți au ajuns la fiecare pas).
  const sessionsByQuestion = new Map<string, Set<string>>();
  for (const e of shownEvents) {
    if (!e.questionId || !e.sessionId) continue;
    if (!sessionsByQuestion.has(e.questionId)) {
      sessionsByQuestion.set(e.questionId, new Set());
    }
    sessionsByQuestion.get(e.questionId)!.add(e.sessionId);
  }

  // Abandonuri per întrebare.
  const abandonedByQuestion = new Map<string, number>();
  for (const e of abandonedEvents) {
    if (!e.questionId) continue;
    abandonedByQuestion.set(
      e.questionId,
      (abandonedByQuestion.get(e.questionId) ?? 0) + 1,
    );
  }

  // ─── Construire pași funnel (în ordinea întrebărilor) ────────────────────────
  const steps: FunnelStep[] = selected.questions.map((q, i, arr) => {
    const reached = sessionsByQuestion.get(q.id)?.size ?? 0;
    const prevReached =
      i === 0 ? starts : sessionsByQuestion.get(arr[i - 1].id)?.size ?? 0;

    const dropOffPercent =
      prevReached > 0
        ? Math.max(0, ((prevReached - reached) / prevReached) * 100)
        : 0;

    return {
      questionId: q.id,
      text: q.text,
      order: q.order,
      reached,
      abandoned: abandonedByQuestion.get(q.id) ?? 0,
      dropOffPercent,
    };
  });

  // Cel mai mare drop-off între pași consecutivi (ignorăm primul pas).
  let biggestDropOff: { text: string; dropOffPercent: number } | null = null;
  for (let i = 1; i < steps.length; i++) {
    if (
      !biggestDropOff ||
      steps[i].dropOffPercent > biggestDropOff.dropOffPercent
    ) {
      biggestDropOff = {
        text: steps[i].text,
        dropOffPercent: steps[i].dropOffPercent,
      };
    }
  }
  if (biggestDropOff && biggestDropOff.dropOffPercent <= 0) {
    biggestDropOff = null;
  }

  const completionRate = starts > 0 ? completions / starts : 0;
  const hasEvents = shownEvents.length > 0;

  return (
    <div
      className="min-h-full p-7"
      style={{ fontFamily: "'DM Sans', 'Inter', sans-serif" }}
    >
      {header}
      <QuestionnaireFunnelClient
        title={selected.title}
        starts={starts}
        completions={completions}
        completionRate={completionRate}
        steps={steps}
        biggestDropOff={biggestDropOff}
        hasEvents={hasEvents}
      />
    </div>
  );
}
