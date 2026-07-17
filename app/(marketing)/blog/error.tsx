"use client";

import { useEffect } from "react";
import { AlertCircle } from "lucide-react";

export default function BlogError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Blog Error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center p-6 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30 mb-6">
        <AlertCircle className="h-10 w-10 text-red-600 dark:text-red-400" />
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-foreground mb-3">
        A apărut o problemă
      </h2>
      <p className="text-muted-foreground mb-8 max-w-md">
        Nu am putut încărca articolele în acest moment. Te rugăm să încerci din nou.
      </p>
      <button
        onClick={() => reset()}
        className="rounded-xl bg-[#7FA34A] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#7FA34A]/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7FA34A] transition-colors"
      >
        Încearcă din nou
      </button>
    </div>
  );
}
