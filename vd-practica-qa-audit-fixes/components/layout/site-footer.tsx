import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { ModeToggle } from "@/components/layout/mode-toggle";
import { Icons } from "../shared/icons";
import { Logo } from "@/components/shared/logo";

export function SiteFooter({ className }: React.HTMLAttributes<HTMLElement>) {
  return (
    <footer
      className={cn("relative overflow-hidden border-t", className)}
      style={{
        background: "linear-gradient(170deg, #f8fafc 0%, #f0fdfa 40%, #fff1f2 80%, #faf5ff 100%)",
        borderColor: "rgba(6, 182, 212, 0.12)"
      }}
    >
      {/* Decorative top gradient bar */}
      <div className="h-[3px] w-full" style={{ background: "linear-gradient(90deg, #06b6d4, #f43f5e, #8b5cf6)" }} />

      {/* Background ambient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 right-[-5%] h-[400px] w-[400px] rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, rgba(6, 182, 212, 0.25), transparent)" }} />
        <div className="absolute bottom-[-5%] left-[-5%] h-[350px] w-[350px] rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, rgba(244, 63, 94, 0.20), transparent)" }} />
      </div>

      <div className="relative container max-w-7xl px-6 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">

          {/* Col 1: Brand Info */}
          <div className="md:col-span-4 flex flex-col">
            <Link href="/" className="mb-6 inline-flex">
              <Logo />
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed mb-6 max-w-xs" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Platformă premium de digitalizare, automatizare și eficientizare operațională dedicată IMM-urilor din România.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {["Audit Digital", "Securizat", "Fără Cod Ascuns"].map((tag) => (
                <span
                  key={tag}
                  className="badge-cyber-cyan py-0.5 px-2.5 text-[10px]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <Link
                href={siteConfig.links.github}
                target="_blank"
                className="flex h-9 w-9 items-center justify-center rounded-full border bg-white/70 text-slate-500 hover:border-rose-400 hover:text-rose-600 transition-all duration-300 shadow-sm"
              >
                <Icons.gitHub className="size-4" />
              </Link>
              <Link
                href="https://www.linkedin.com"
                target="_blank"
                className="flex h-9 w-9 items-center justify-center rounded-full border bg-white/70 text-slate-500 hover:border-rose-400 hover:text-rose-600 transition-all duration-300 shadow-sm"
              >
                <Icons.twitter className="size-4" />
              </Link>
            </div>
          </div>

          {/* Col 2: Servicii */}
          <div className="md:col-span-2">
            <h3 className="text-slate-900 font-bold mb-5 text-xs uppercase tracking-widest" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Servicii</h3>
            <ul className="space-y-3" style={{ fontFamily: "'Outfit', sans-serif" }}>
              {[
                { label: "Evaluare Digitală", href: "/services" },
                { label: "Automatizări Flux", href: "/services" },
                { label: "Infrastructură Cloud", href: "/services" },
                { label: "Cyber Security", href: "/services" },
              ].map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-sm text-slate-500 hover:text-rose-600 transition-colors font-medium">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Resurse */}
          <div className="md:col-span-3">
            <h3 className="text-slate-900 font-bold mb-5 text-xs uppercase tracking-widest" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Resurse</h3>
            <ul className="space-y-3" style={{ fontFamily: "'Outfit', sans-serif" }}>
              {[
                { label: "Blog & Insights", href: "/blog" },
                { label: "Chestionare de Evaluare", href: "/chestionare" },
                { label: "Evaluare Resurse Umane", href: "/evaluare-hr" },
                { label: "Prețuri", href: "/pricing" },
                { label: "Parteneri", href: "/partners" },
              ].map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-sm text-slate-500 hover:text-rose-600 transition-colors font-medium">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Companie & Mini CTA */}
          <div className="md:col-span-3">
            <h3 className="text-slate-900 font-bold mb-5 text-xs uppercase tracking-widest" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Companie</h3>
            <ul className="space-y-3 mb-6" style={{ fontFamily: "'Outfit', sans-serif" }}>
              {[
                { label: "Despre Noi", href: "/despre-noi" },
                { label: "Politica GDPR", href: "/gdpr" },
                { label: "Termeni & Condiții", href: "/termeni" },
              ].map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-sm text-slate-500 hover:text-rose-600 transition-colors font-medium">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/chestionare"
              className="btn-cyber-primary w-full text-center justify-center py-2.5 text-xs"
            >
              Evaluare gratuită <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t py-6" style={{ borderColor: "rgba(6, 182, 212, 0.12)" }}>
        <div className="container max-w-7xl px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400 text-center md:text-left" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Copyright &copy; {new Date().getFullYear()}{" "}
            <span className="font-semibold text-slate-600">VreauDigitalizare.eu</span>
            {" "}— Toate drepturile rezervate.
          </p>
          <div className="flex items-center gap-6" style={{ fontFamily: "'Outfit', sans-serif" }}>
            <Link href="/gdpr" className="text-xs text-slate-400 hover:text-rose-600 transition-colors">Confidențialitate</Link>
            <Link href="/termeni" className="text-xs text-slate-400 hover:text-rose-600 transition-colors">Termeni</Link>
            <ModeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
