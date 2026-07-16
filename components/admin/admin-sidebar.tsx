"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  ClipboardList,
  FileText,
  Users,
  BarChart2,
  Settings,
  LogOut,
  CheckCircle2,
  ExternalLink,
  Calendar,
  Filter,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/shared/logo";
import { UserAvatar } from "@/components/shared/user-avatar";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard",            icon: LayoutDashboard,  exact: true },
  { href: "/admin/appointments",   label: "Appointments",   icon: Calendar },
  { href: "/admin/questionnaires", label: "Questionnaires", icon: ClipboardList },
  { href: "/admin/content",        label: "Content",        icon: FileText },
  { href: "/admin/leads",          label: "Leads",          icon: Users },
  { href: "/admin/analytics",      label: "Analytics",      icon: BarChart2 },
  { href: "/admin/analytics/chestionare", label: "Funnel Chestionare", icon: Filter },
  { href: "/admin/settings",       label: "Settings",       icon: Settings },
];

interface AdminSidebarProps {
  user: { name?: string | null; email?: string | null; image?: string | null };
}

export function AdminSidebar({ user }: AdminSidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  return (
    <aside className="relative flex h-full w-[240px] flex-shrink-0 flex-col overflow-hidden border-r border-slate-800/60 bg-gradient-to-b from-slate-900 via-slate-900 to-[#150b2e] text-slate-300">
      {/* Ambient glow accents */}
      <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-1/3 h-52 w-52 rounded-full bg-fuchsia-500/10 blur-3xl" />

      {/* Logo */}
      <div className="relative flex items-center border-b border-white/5 px-5 py-5">
        <div className="rounded-xl bg-white/95 px-3 py-2 shadow-sm ring-1 ring-white/10">
          <Logo className="h-8" />
        </div>
      </div>

      <div className="relative px-4 py-4">
        <Link
          href="/"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-[12px] font-semibold text-slate-200 backdrop-blur-sm transition-all hover:border-violet-400/40 hover:bg-white/10 hover:text-white"
        >
          <ExternalLink className="size-3.5" />
          Înapoi la Site
        </Link>
      </div>

      {/* Nav */}
      <nav className="relative flex flex-1 flex-col gap-1 px-3 py-2">
        <p className="px-2.5 pb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
          Meniu
        </p>
        {NAV_ITEMS.map(({ href, label, icon: Icon, exact }) => {
          const active = isActive(href, exact);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-200",
                active
                  ? "bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white shadow-lg shadow-violet-900/40"
                  : "text-slate-400 hover:bg-white/5 hover:text-white",
              )}
            >
              <Icon
                className={cn(
                  "size-4 transition-colors",
                  active ? "text-white" : "text-slate-500 group-hover:text-violet-300",
                )}
              />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* User row */}
      <div className="relative m-3 flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3 py-3 backdrop-blur-sm">
        <UserAvatar
          user={{ name: user?.name || null, image: user?.image || null }}
          className="size-8 border border-white/20 flex-shrink-0"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-semibold text-white">
            {user?.name ?? "Admin"}
          </p>
          <p className="truncate text-[11px] text-slate-400">{user?.email}</p>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          title="Sign out"
          className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-500/20 hover:text-red-300"
        >
          <LogOut className="size-3.5" />
        </button>
      </div>
    </aside>
  );
}
