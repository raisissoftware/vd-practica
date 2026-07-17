import * as React from "react";
import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { ModeToggle } from "@/components/layout/mode-toggle";
import { Icons } from "../shared/icons";

export function SiteFooter({ className }: React.HTMLAttributes<HTMLElement>) {
  return (
    <footer
      className={cn(
        "border-t border-[#F1E8DA] bg-[#FFF9F1] relative overflow-hidden",
        className
      )}
    >
      {/* Subtle warm dot grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle, #F7B44A22 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="container max-w-7xl px-4 md:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">

          {/* Column 1: Brand */}
          <div className="flex flex-col">
            {/* Logo / Brand name */}
            <Link
              href="/"
              className="font-heading text-lg font-extrabold mb-4 bg-gradient-to-r from-[#F7B44A] to-[#7FA34A] bg-clip-text text-transparent inline-block"
            >
              VreauDigitalizare
            </Link>
            <p className="text-sm text-[#6C665F] leading-relaxed mb-6">
              Platforma B2B completă care te ajută să elimini munca manuală, să scazi costurile și să scalezi eficient prin soluții software și automatizări.
            </p>
            <div className="flex items-center gap-4 mt-auto">
              <Link
                href={siteConfig.links.github}
                target="_blank"
                className="text-[#6C665F] hover:text-[#7FA34A] transition-colors duration-200"
                aria-label="GitHub"
              >
                <Icons.gitHub className="size-5" />
              </Link>
            </div>
          </div>

          {/* Column 2: Servicii */}
          <div>
            <h3 className="text-sm font-bold text-[#3B352F] mb-5 uppercase tracking-wider">
              Servicii
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Evaluare Digitală", href: "/servicii/evaluare" },
                { label: "Dezvoltare Software", href: "/servicii/dezvoltare" },
                { label: "Automatizări Fluxuri", href: "/servicii/automatizari" },
                { label: "Migrare Cloud", href: "/servicii/cloud" },
                { label: "Securitate Cibernetică", href: "/servicii/securitate" },
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#6C665F] hover:text-[#7FA34A] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resurse */}
          <div>
            <h3 className="text-sm font-bold text-[#3B352F] mb-5 uppercase tracking-wider">
              Resurse
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Blog", href: "/blog" },
                { label: "Ghiduri de Digitalizare", href: "/ghiduri" },
                { label: "Studii de caz", href: "/studii-de-caz" },
                { label: "FAQ", href: "/faq" },
                { label: "Chestionar Maturitate", href: "/chestionare/evaluare-maturitate-digitala" },
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#6C665F] hover:text-[#7FA34A] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Companie */}
          <div>
            <h3 className="text-sm font-bold text-[#3B352F] mb-5 uppercase tracking-wider">
              Companie
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Despre Noi", href: "/despre-noi" },
                { label: "Cariere", href: "/cariere" },
                { label: "Contact", href: "#contact" },
                { label: "Termeni și Condiții", href: "/termeni" },
                { label: "Politica de Confidențialitate", href: "/gdpr" },
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#6C665F] hover:text-[#7FA34A] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#F1E8DA] py-5 relative z-10">
        <div className="container max-w-7xl px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#6C665F] text-center md:text-left">
            Copyright &copy; {new Date().getFullYear()} VreauDigitalizare.eu. Toate drepturile rezervate. Made in Romania 🇷🇴
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="/gdpr"
              className="text-xs text-[#6C665F] hover:text-[#3B352F] transition-colors"
            >
              Conformitate GDPR
            </Link>
            <ModeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
