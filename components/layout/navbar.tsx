"use client";

import { useContext } from "react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { useSession } from "next-auth/react";

import { docsConfig } from "@/config/docs";
import { marketingConfig } from "@/config/marketing";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { useScroll as useFramerScroll, useTransform, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { DocsSearch } from "@/components/docs/search";
import { ModalContext } from "@/components/modals/providers";
import { Icons } from "@/components/shared/icons";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { UserAccountNav } from "@/components/layout/user-account-nav";
import { ModeToggle } from "@/components/layout/mode-toggle";
import { Logo } from "@/components/shared/logo";

interface NavBarProps {
  scroll?: boolean;
  large?: boolean;
}

export function NavBar({ scroll = false }: NavBarProps) {
  const { scrollY } = useFramerScroll();
  const headerHeight = useTransform(scrollY, [0, 50], ["80px", "64px"]);
  const backdropBlur = useTransform(scrollY, [0, 50], ["blur(0px)", "blur(12px)"]);

  const { data: session, status } = useSession();
  const { setShowSignInModal } = useContext(ModalContext);

  const selectedLayout = useSelectedLayoutSegment();
  const documentation = selectedLayout === "docs";

  const configMap = {
    docs: docsConfig.mainNav,
  };

  const links =
    (selectedLayout && configMap[selectedLayout]) || marketingConfig.mainNav;

  return (
    <motion.header
      style={{
        height: headerHeight,
        backdropFilter: scroll ? backdropBlur : "none",
        WebkitBackdropFilter: scroll ? backdropBlur : "none",
        backgroundColor: scroll ? "hsl(var(--glass-bg))" : "transparent",
        borderColor: scroll ? "hsl(var(--glass-border))" : "transparent",
      }}
      className={cn(
        "sticky top-0 z-40 flex w-full justify-center transition-colors duration-300",
        scroll && "border-b shadow-[0_1px_4px_rgba(124,58,237,0.12)]"
      )}
    >
      <MaxWidthWrapper
        className="flex h-full items-center justify-between"
        large={documentation}
      >
        {/* Brand — left aligned */}
        <Link href="/" className="flex items-center shrink-0">
          <Logo className="h-9 md:h-10" />
        </Link>

        {/* Right cluster: nav links + actions */}
        <div className="flex items-center gap-1 lg:gap-3">
          {links && links.length > 0 ? (
            <nav className="hidden gap-1 md:flex items-center mr-2 lg:mr-4">
              {links.map((item, index) => {
                const isActive =
                  item.href === "/"
                    ? selectedLayout === null
                    : item.href.startsWith(`/${selectedLayout}`);
                return (
                  <Link
                    key={index}
                    href={item.disabled ? "#" : item.href}
                    prefetch={true}
                    className={cn(
                      "relative px-3.5 py-2 text-sm font-semibold transition-colors duration-200 text-slate-600 dark:text-zinc-400 hover:text-foreground dark:hover:text-foreground z-10",
                      isActive && "text-white dark:text-white",
                      item.disabled && "cursor-not-allowed opacity-80"
                    )}
                  >
                    {item.title}
                    {isActive && (
                      <motion.div
                        layoutId="navbar-active-pill"
                        className="absolute inset-0 rounded-full -z-10 bg-gradient-to-r from-violet-600 to-fuchsia-500 shadow-sm shadow-fuchsia-500/30"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          ) : null}

          {/* Theme toggle (desktop) */}
          <div className="hidden md:flex items-center mr-1">
            <ModeToggle />
          </div>

          {/* right header for docs */}
          {documentation ? (
            <div className="hidden flex-1 items-center space-x-4 sm:justify-end lg:flex">
              <div className="hidden lg:flex lg:grow-0">
                <DocsSearch />
              </div>
              <div className="flex lg:hidden">
                <Icons.search className="size-6 text-muted-foreground" />
              </div>
              <div className="flex space-x-4">
                <Link
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icons.gitHub className="size-7" />
                  <span className="sr-only">GitHub</span>
                </Link>
              </div>
            </div>
          ) : null}

          {session ? (
            <div className="hidden items-center gap-3 md:flex">
              <Link
                href={session.user.role === "ADMIN" ? "/admin" : "/dashboard"}
              >
                <Button
                  className="gap-1.5 px-4 h-9 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white shadow-md shadow-fuchsia-500/25 hover:shadow-fuchsia-500/45 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 font-semibold"
                  size="sm"
                >
                  <span>Dashboard</span>
                  <Icons.arrowRight className="size-3.5" />
                </Button>
              </Link>
              <UserAccountNav />
            </div>
          ) : status === "unauthenticated" ? (
            <div className="hidden items-center gap-3 md:flex">
              {/* Admin Sign In — secondary, premium ghost style */}
              <Link
                href="/login"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 transition-all duration-200 hover:border-indigo-400/50 hover:bg-indigo-50/50 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-indigo-950/20 dark:hover:text-indigo-400"
              >
                <Icons.lock className="size-3.5 opacity-70" />
                Admin Sign In
              </Link>

              {/* Start Assessment — primary gradient CTA */}
              <Link
                href="/chestionare"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 px-4 text-xs font-bold text-white shadow-md shadow-fuchsia-500/25 transition-all duration-200 hover:shadow-fuchsia-500/45 hover:scale-[1.04] active:scale-[0.97]"
              >
                Start Assessment
                <Icons.arrowRight className="size-3.5" />
              </Link>
            </div>
          ) : (
            <div className="hidden items-center gap-2.5 md:flex">
              <Skeleton className="h-9 w-[108px] rounded-full" />
              <Skeleton className="h-9 w-[108px] rounded-full" />
            </div>
          )}
        </div>
      </MaxWidthWrapper>
    </motion.header>
  );
}
