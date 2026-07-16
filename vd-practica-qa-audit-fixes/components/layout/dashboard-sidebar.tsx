"use client";

import { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavItem, SidebarNavItem } from "@/types";
import { Menu, PanelLeftClose, PanelRightClose } from "lucide-react";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { UpgradeCard } from "@/components/dashboard/upgrade-card";
import { Icons } from "@/components/shared/icons";
import { Logo } from "@/components/shared/logo";

interface DashboardSidebarProps {
  links: SidebarNavItem[];
}

export function DashboardSidebar({ links }: DashboardSidebarProps) {
  const path = usePathname();
  const { isTablet } = useMediaQuery();
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(!isTablet);

  const toggleSidebar = () => setIsSidebarExpanded(!isSidebarExpanded);

  useEffect(() => {
    setIsSidebarExpanded(!isTablet);
  }, [isTablet]);

  return (
    <TooltipProvider delayDuration={0}>
      <div className="sticky top-0 h-full">
        <ScrollArea className="h-full overflow-y-auto">
          <aside
            className={cn(
              isSidebarExpanded ? "w-[220px] xl:w-[260px]" : "w-[68px]",
              "hidden h-screen md:flex flex-col",
            )}
            style={{
              background: "linear-gradient(180deg, #0f172a 0%, #0c1526 60%, #0f172a 100%)",
              borderRight: "1px solid rgba(6,182,212,0.12)",
            }}
          >
            {/* Top: Logo + toggle */}
            <div className="flex h-14 shrink-0 items-center px-4 lg:h-[60px]"
              style={{ borderBottom: "1px solid rgba(6,182,212,0.10)" }}>
              {isSidebarExpanded ? (
                <Link href="/" className="mr-auto">
                  <Logo />
                </Link>
              ) : null}
              <button
                onClick={toggleSidebar}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-200",
                  "text-slate-400 hover:text-cyan-400 hover:bg-cyan-400/10",
                  !isSidebarExpanded && "mx-auto"
                )}
              >
                {isSidebarExpanded ? (
                  <PanelLeftClose size={16} />
                ) : (
                  <PanelRightClose size={16} />
                )}
                <span className="sr-only">Toggle Sidebar</span>
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex flex-1 flex-col gap-6 px-3 py-5 overflow-y-auto">
              {links.map((section) => (
                <section key={section.title} className="flex flex-col gap-1">
                  {isSidebarExpanded ? (
                    <p
                      className="mb-1 px-2 text-[10px] font-bold uppercase tracking-widest text-slate-500"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {section.title}
                    </p>
                  ) : (
                    <div className="h-3" />
                  )}
                  {section.items.map((item) => {
                    const Icon = Icons[item.icon || "arrowRight"];
                    const isActive = path === item.href;
                    return (
                      item.href && (
                        <Fragment key={`link-fragment-${item.title}`}>
                          {isSidebarExpanded ? (
                            <Link
                              key={`link-${item.title}`}
                              href={item.disabled ? "#" : item.href}
                              className={cn(
                                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200",
                                isActive
                                  ? "text-white"
                                  : "text-slate-400 hover:text-white hover:bg-white/5",
                                item.disabled && "cursor-not-allowed opacity-50 hover:bg-transparent hover:text-slate-400",
                              )}
                              style={
                                isActive
                                  ? {
                                      background: "linear-gradient(135deg, rgba(6,182,212,0.20) 0%, rgba(244,63,94,0.12) 100%)",
                                      border: "1px solid rgba(6,182,212,0.25)",
                                    }
                                  : {}
                              }
                            >
                              <Icon
                                className={cn(
                                  "size-4 shrink-0 transition-colors",
                                  isActive ? "text-cyan-400" : "text-slate-500 group-hover:text-cyan-400"
                                )}
                              />
                              <span style={{ fontFamily: "'Outfit', sans-serif" }}>{item.title}</span>
                              {item.badge && (
                                <span
                                  className="ml-auto flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full px-1.5 text-[10px] font-bold text-white"
                                  style={{ background: "linear-gradient(135deg, #f43f5e, #8b5cf6)" }}
                                >
                                  {item.badge}
                                </span>
                              )}
                            </Link>
                          ) : (
                            <Tooltip key={`tooltip-${item.title}`}>
                              <TooltipTrigger asChild>
                                <Link
                                  key={`link-tooltip-${item.title}`}
                                  href={item.disabled ? "#" : item.href}
                                  className={cn(
                                    "flex items-center justify-center rounded-xl py-2.5 transition-all duration-200",
                                    isActive
                                      ? "text-cyan-400"
                                      : "text-slate-500 hover:text-white hover:bg-white/5",
                                    item.disabled && "cursor-not-allowed opacity-50",
                                  )}
                                  style={
                                    isActive
                                      ? {
                                          background: "linear-gradient(135deg, rgba(6,182,212,0.18), rgba(244,63,94,0.10))",
                                          border: "1px solid rgba(6,182,212,0.22)",
                                        }
                                      : {}
                                  }
                                >
                                  <Icon className="size-4" />
                                </Link>
                              </TooltipTrigger>
                              <TooltipContent side="right" className="font-semibold">
                                {item.title}
                              </TooltipContent>
                            </Tooltip>
                          )}
                        </Fragment>
                      )
                    );
                  })}
                </section>
              ))}
            </nav>

            {/* Bottom: Upgrade card */}
            <div className="shrink-0 p-3" style={{ borderTop: "1px solid rgba(6,182,212,0.10)" }}>
              {isSidebarExpanded ? <UpgradeCard /> : null}
            </div>
          </aside>
        </ScrollArea>
      </div>
    </TooltipProvider>
  );
}

export function MobileSheetSidebar({ links }: DashboardSidebarProps) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { isSm, isMobile } = useMediaQuery();

  if (isSm || isMobile) {
    return (
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <button
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-slate-500 transition-all hover:text-cyan-500 md:hidden"
            style={{ borderColor: "rgba(6,182,212,0.20)", background: "rgba(6,182,212,0.04)" }}
          >
            <Menu className="size-4" />
            <span className="sr-only">Toggle navigation menu</span>
          </button>
        </SheetTrigger>
        <SheetContent
          side="left"
          className="flex flex-col p-0 border-r"
          style={{
            background: "linear-gradient(180deg, #0f172a 0%, #0c1526 100%)",
            borderColor: "rgba(6,182,212,0.15)",
          }}
        >
          <ScrollArea className="h-full overflow-y-auto">
            <div className="flex h-screen flex-col">
              <div className="flex items-center gap-3 px-6 py-5" style={{ borderBottom: "1px solid rgba(6,182,212,0.10)" }}>
                <Link href="/" onClick={() => setOpen(false)}>
                  <Logo />
                </Link>
              </div>

              <nav className="flex flex-1 flex-col gap-6 p-4 text-sm font-medium">
                {links.map((section) => (
                  <section key={section.title} className="flex flex-col gap-1">
                    <p
                      className="mb-1 px-2 text-[10px] font-bold uppercase tracking-widest text-slate-500"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {section.title}
                    </p>
                    {section.items.map((item) => {
                      const Icon = Icons[item.icon || "arrowRight"];
                      const isActive = path === item.href;
                      return (
                        item.href && (
                          <Fragment key={`link-fragment-${item.title}`}>
                            <Link
                              key={`link-${item.title}`}
                              onClick={() => { if (!item.disabled) setOpen(false); }}
                              href={item.disabled ? "#" : item.href}
                              className={cn(
                                "group flex items-center gap-3 rounded-xl px-3 py-2.5 font-semibold transition-all duration-200",
                                isActive
                                  ? "text-white"
                                  : "text-slate-400 hover:text-white hover:bg-white/5",
                                item.disabled && "cursor-not-allowed opacity-50",
                              )}
                              style={
                                isActive
                                  ? {
                                      background: "linear-gradient(135deg, rgba(6,182,212,0.20), rgba(244,63,94,0.12))",
                                      border: "1px solid rgba(6,182,212,0.25)",
                                    }
                                  : {}
                              }
                            >
                              <Icon className={cn("size-4 shrink-0", isActive ? "text-cyan-400" : "text-slate-500 group-hover:text-cyan-400")} />
                              <span style={{ fontFamily: "'Outfit', sans-serif" }}>{item.title}</span>
                              {item.badge && (
                                <span
                                  className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold text-white"
                                  style={{ background: "linear-gradient(135deg, #f43f5e, #8b5cf6)" }}
                                >
                                  {item.badge}
                                </span>
                              )}
                            </Link>
                          </Fragment>
                        )
                      );
                    })}
                  </section>
                ))}

                <div className="mt-auto pt-4" style={{ borderTop: "1px solid rgba(6,182,212,0.10)" }}>
                  <UpgradeCard />
                </div>
              </nav>
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <div className="flex size-9 animate-pulse rounded-xl bg-slate-800 md:hidden" />
  );
}
