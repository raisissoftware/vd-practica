import { prisma } from "@/lib/db";
import DirectoryClient from "@/components/questionnaire/DirectoryClient";

export const metadata = {
  title: "Chestionare de Evaluare | VreauDigitalizare",
  description: "Explorează colecția noastră de chestionare dinamice concepute pentru a evalua nivelul tău de digitalizare.",
};

export const revalidate = 0; // Force dynamic fetching for new questionnaires

export default async function ChestionareSelectionPage() {
  const questionnaires = await prisma.questionnaire.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <DirectoryClient questionnaires={questionnaires} />
    </div>
  );
}
