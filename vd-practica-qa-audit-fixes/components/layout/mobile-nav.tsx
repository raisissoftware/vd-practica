"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { useSession } from "next-auth/react";

import { docsConfig } from "@/config/docs";
import { marketingConfig } from "@/config/marketing";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { DocsSidebarNav } from "@/components/docs/sidebar-nav";
import { Icons } from "@/components/shared/icons";
import { ModeToggle } from "./mode-toggle";
import { Logo } from "@/components/shared/logo";

export function NavMobile() {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const selectedLayout = useSelectedLayoutSegment();
  const documentation = selectedLayout === "docs";

  const configMap: Record<string, typeof docsConfig.mainNav> = {
    docs: docsConfig.mainNav,
  };

  const links =
    (selectedLayout && configMap[selectedLayout]) || marketingConfig.mainNav;

  // Filter out any contact pages if they exist in mainNav config dynamically
  const filteredLinks = links?.filter(link => link.href !== "/contact") || [];

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [open]);

  return (
    <>
      {/* Hamburger toggle */}
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "fixed right-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 md:hidden",
          open
            ? "bg-white shadow-md border border-slate-200"
            : "bg-white/80 backdrop-blur-md shadow-sm border border-slate-100"
        )}
        aria-label="Toggle menu"
      >
        {open ? (
          <X className="size-5 text-slate-700" />
        ) : (
          <Menu className="size-5 text-slate-700" />
        )}
      </button>

      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/10 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Slide-in panel */}
      <nav
        className={cn(
          "fixed right-0 top-0 z-40 h-full w-[300px] overflow-auto py-20 px-6 transition-transform duration-300 ease-in-out lg:hidden",
          open ? "translate-x-0" : "translate-x-full"
        )}
        style={{
          background: "rgba(255, 255, 255, 0.98)",
          fontFamily: "'Outfit', sans-serif",
          borderLeft: "1px solid rgba(244,63,94,0.1)",
          boxShadow: "-10px 0 50px rgba(6,182,212,0.08)",
          backdropFilter: "blur(20px)"
        }}
      >
        {/* Brand Logo */}
        <div className="mb-10 flex justify-start pl-2">
          <Logo />
        </div>

        {/* Nav links */}
        <ul className="space-y-1.5 mb-8">
          {filteredLinks.map(({ title, href }) => {
            const isActive = href === "/"
              ? selectedLayout === null
              : selectedLayout !== null && href.startsWith(`/${selectedLayout}`);
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex w-full items-center rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200",
                    isActive
                      ? "text-rose-500 bg-rose-50/50"
                      : "text-slate-600 hover:text-rose-500 hover:bg-rose-50/30"
                  )}
                >
                  {title}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Divider */}
        <div className="h-[1px] w-full bg-slate-100 mb-6" />

        {/* Auth links */}
        {session ? (
          <ul className="space-y-1.5 mb-8">
            {session.user.role === "ADMIN" && (
              <li>
                <Link
                  href="/admin"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:text-rose-500 hover:bg-rose-50/30 transition-all"
                >
                  Admin Panel
                </Link>
              </li>
            )}
            <li>
              <Link
                href="/dashboard"
                onClick={() => setOpen(false)}
                className="flex w-full items-center rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:text-rose-500 hover:bg-rose-50/30 transition-all"
              >
                Dashboard
              </Link>
            </li>
          </ul>
        ) : (
          <div className="space-y-2 mb-8">
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:border-rose-200 hover:text-rose-500 transition-all"
            >
              Admin Login
            </Link>
          </div>
        )}

        {/* Primary CTA */}
        <Link
          href="/chestionare"
          onClick={() => setOpen(false)}
          className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-xs font-bold text-white transition-all duration-200 hover:scale-[1.02] shadow-md shadow-rose-500/20 bg-rose-500"
          style={{
            fontFamily: "'Space Grotesk', sans-serif"
          }}
        >
          Evaluare Gratuită <ArrowRight className="size-4" />
        </Link>

        {/* Bottom bar */}
        <div className="mt-10 flex items-center justify-between">
          <Link href={siteConfig.links.github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-600 transition-colors">
            <Icons.gitHub className="size-5" />
            <span className="sr-only">GitHub</span>
          </Link>
          <ModeToggle />
        </div>

        {documentation ? (
          <div className="mt-8 block md:hidden">
            <DocsSidebarNav setOpen={setOpen} />
          </div>
        ) : null}
      </nav>
    </>
  );
}
