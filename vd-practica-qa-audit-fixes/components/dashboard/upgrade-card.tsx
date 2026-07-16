import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";

export function UpgradeCard() {
  return (
    <div
      className="relative overflow-hidden rounded-2xl p-4 text-center"
      style={{
        background: "linear-gradient(135deg, rgba(6,182,212,0.12) 0%, rgba(244,63,94,0.08) 50%, rgba(139,92,246,0.12) 100%)",
        border: "1px solid rgba(6,182,212,0.20)",
      }}
    >
      {/* Ambient glow */}
      <div
        className="absolute -top-6 -right-6 h-16 w-16 rounded-full blur-xl pointer-events-none"
        style={{ background: "rgba(244,63,94,0.20)" }}
      />

      <div
        className="mb-2 flex h-8 w-8 mx-auto items-center justify-center rounded-xl"
        style={{
          background: "linear-gradient(135deg, #f43f5e, #8b5cf6)",
          boxShadow: "0 4px 12px rgba(244,63,94,0.30)",
        }}
      >
        <Zap className="size-4 text-white" />
      </div>

      <p
        className="text-xs font-black text-white mb-1"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        Upgrade la Pro
      </p>
      <p
        className="text-[10px] text-slate-400 mb-3 leading-relaxed"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        Deblocheaza toate funcțiile premium
      </p>

      <Link
        href="/dashboard/billing"
        className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold text-white transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
        style={{
          background: "linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%)",
          boxShadow: "0 4px 12px rgba(244,63,94,0.30)",
          fontFamily: "'Outfit', sans-serif",
        }}
      >
        Upgrade acum <ArrowRight className="size-3" />
      </Link>
    </div>
  );
}
