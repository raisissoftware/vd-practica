"use client";

import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

export function PrintButton() {
  return (
    <Button 
      onClick={() => window.print()}
      className="w-full h-12 bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] text-[#3B352F] font-bold rounded-xl shadow-warm-sm hover:shadow-warm-md hover:scale-[1.01] active:scale-[0.99] transition-all print:hidden"
    >
      <FileText className="mr-2 size-4 text-[#3B352F]" />
      Descarcă Raportul PDF
    </Button>
  );
}
