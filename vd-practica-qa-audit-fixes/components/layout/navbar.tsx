"use client";

import { useContext } from "react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { useSession } from "next-auth/react";
import { ArrowRight, ChevronRight, Lock } from "lucide-react";

import { docsConfig } from "@/config/docs";
import { marketingConfig } from "@/config/marketing";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { useScroll } from "@/hooks/use-scroll";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { DocsSearch } from "@/components/docs/search";
import { ModalContext } from "@/components/modals/providers";
import { Icons } from "@/components/shared/icons";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { UserAccountNav } from "@/components/layout/user-account-nav";
import { Logo } from "@/components/shared/logo";

interface NavBarProps {
  scroll?: boolean;
  large?: boolean;
}

export function NavBar({ scroll = false }: NavBarProps) {
  const scrolled = useScroll(50);
  const { data: session, status } = useSession();
  const { setShowSignInModal } = useContext(ModalContext);

  const selectedLayout = useSelectedLayoutSegment();
  const documentation = selectedLayout === "docs";

  const configMap: Record<string, typeof docsConfig.mainNav> = {
    docs: docsConfig.mainNav,
  };

  const links =
    (selectedLayout && configMap[selectedLayout]) || marketingConfig.mainNav;

  const isScrolled = scroll ? scrolled : true;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 flex w-full justify-center transition-all duration-300",
        isScrolled
          ? "bg-white/85 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      )}
      style={isScrolled ? { borderBottom: "1px solid rgba(6, 182, 212, 0.12)" } : {}}
    >
      <MaxWidthWrapper
        className="flex h-16 items-center justify-between py-4"
        large={documentation}
      >
        <div className="flex gap-8 md:gap-12">
          <Link href="/" className="flex items-center shrink-0">
            <Logo />
          </Link>

          {links && links.length > 0 ? (
            <nav className="hidden gap-1.5 md:flex items-center">
              {links.map((item, index) => {
                const isActive = item.href === "/"
                  ? selectedLayout === null
                  : selectedLayout !== null && item.href.startsWith(`/${selectedLayout}`);
                return (
                  <Link
                    key={index}
                    href={item.disabled ? "#" : item.href}
                    prefetch={true}
                    className={cn(
                      "relative px-4 py-2 text-sm font-semibold rounded-full transition-all duration-300",
                      isActive
                        ? "text-rose-600 bg-rose-50/70"
                        : "text-slate-600 hover:text-rose-600 hover:bg-slate-50",
                      item.disabled && "cursor-not-allowed opacity-50",
                    )}
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {item.title}
                  </Link>
                );
              })}
            </nav>
          ) : null}
        </div>

        <div className="flex items-center gap-3">
          {session ? (
            <div className="hidden items-center gap-3 md:flex">
              <Link href={session.user.role === "ADMIN" ? "/admin" : "/dashboard"}>
                <button
                  className="btn-cyber-primary"
                  style={{ padding: "0.5rem 1.25rem", borderRadius: "9999px" }}
                >
                  Dashboard <ChevronRight className="size-4" />
                </button>
              </Link>
              <UserAccountNav />
            </div>
          ) : status === "unauthenticated" ? (
            <div className="hidden items-center gap-3 md:flex">
              <Link
                href="/login"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border px-4 text-xs font-semibold text-slate-600 hover:text-cyan-600 hover:border-cyan-400 bg-white/50 backdrop-blur-sm transition-all duration-300"
              >
                <Lock className="size-3" />
                Admin
              </Link>

              <Link
                href="/chestionare"
                className="btn-cyber-primary"
                style={{ padding: "0.5rem 1.5rem", borderRadius: "9999px" }}
              >
                Evaluare Gratuită
                <ArrowRight className="size-4" />
              </Link>
            </div>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Skeleton className="h-9 w-24 rounded-full" />
              <Skeleton className="h-9 w-36 rounded-full" />
            </div>
          )}
        </div>
      </MaxWidthWrapper>
    </header>
  );
}
