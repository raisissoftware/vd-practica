"use client";

import { useContext } from "react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { useSession } from "next-auth/react";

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

  const configMap = {
    docs: docsConfig.mainNav,
  };

  const links =
    (selectedLayout && configMap[selectedLayout]) || marketingConfig.mainNav;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 flex w-full justify-center transition-all duration-300",
        scroll
          ? scrolled
            ? "border-b border-[#F1E8DA] bg-white/95 backdrop-blur-xl shadow-warm-sm"
            : "bg-transparent border-transparent"
          : "border-b border-[#F1E8DA] bg-white/95 backdrop-blur-xl shadow-warm-sm"
      )}
    >
      <MaxWidthWrapper
        className="flex h-16 items-center justify-between py-3"
        large={documentation}
      >
        <div className="flex gap-8 md:gap-10">
          <Link href="/" className="flex items-center">
            <Logo className="h-9 md:h-11" />
          </Link>

          {links && links.length > 0 ? (
            <nav className="hidden gap-1 md:flex items-center">
              {links.map((item, index) => (
                <Link
                  key={index}
                  href={item.disabled ? "#" : item.href}
                  prefetch={true}
                  className={cn(
                    "relative px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 text-[#6C665F] hover:text-[#3B352F] hover:bg-[#FFF9F1]",
                    item.href.startsWith(`/${selectedLayout}`) &&
                      "text-[#3B352F] bg-[#FFF9F1]",
                    item.disabled && "cursor-not-allowed opacity-60",
                  )}
                >
                  {item.title}
                </Link>
              ))}
            </nav>
          ) : null}
        </div>

        <div className="flex items-center space-x-3">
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
                  <Icons.gitHub className="size-7 text-[#6C665F] hover:text-[#3B352F] transition-colors" />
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
                  className="gap-2 px-5 h-9 rounded-full text-xs"
                  size="sm"
                >
                  <span>{session.user.role === "ADMIN" ? "Panou Admin" : "Contul meu"}</span>
                  <Icons.arrowRight className="size-3.5" />
                </Button>
              </Link>
              <UserAccountNav />
            </div>
          ) : status === "unauthenticated" ? (
            <div className="hidden items-center gap-3 md:flex">
              {/* Admin Sign In — secondary outline style */}
              <Link
                href="/login"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#F1E8DA] bg-white px-4 text-xs font-semibold text-[#6C665F] transition-all duration-200 hover:border-[#7FA34A]/40 hover:bg-[#F0F7E6] hover:text-[#7FA34A]"
              >
                <Icons.lock className="size-3.5 opacity-70" />
                Admin
              </Link>

              {/* Start Assessment — primary mango CTA */}
              <Link
                href="/chestionare"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] px-5 text-xs font-bold text-[#3B352F] shadow-mango-sm transition-all duration-200 hover:shadow-mango-md hover:scale-[1.03] active:scale-[0.97]"
              >
                Evaluare gratuită
                <Icons.arrowRight className="size-3.5" />
              </Link>
            </div>
          ) : (
            <div className="hidden items-center gap-2.5 md:flex">
              <Skeleton className="h-9 w-[90px] rounded-full bg-[#F1E8DA]" />
              <Skeleton className="h-9 w-[130px] rounded-full bg-[#F1E8DA]" />
            </div>
          )}
        </div>
      </MaxWidthWrapper>
    </header>
  );
}
