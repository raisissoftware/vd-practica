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
  ExternalLink,
  Calendar,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/shared/logo";
import { UserAvatar } from "@/components/shared/user-avatar";

const NAV_ITEMS = [
  { href: "/admin",                label: "Dashboard",       icon: LayoutDashboard, exact: true },
  { href: "/admin/appointments",   label: "Appointments",    icon: Calendar },
  { href: "/admin/questionnaires", label: "Questionnaires",  icon: ClipboardList },
  { href: "/admin/content",        label: "Content",         icon: FileText },
  { href: "/admin/leads",          label: "Leads",           icon: Users },
  { href: "/admin/analytics",      label: "Analytics",       icon: BarChart2 },
  { href: "/admin/settings",       label: "Settings",        icon: Settings },
];

interface AdminSidebarProps {
  user: { name?: string | null; email?: string | null; image?: string | null; role?: string };
}

export function AdminSidebar({ user }: AdminSidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  const filteredNavItems = NAV_ITEMS.filter((item) => {
    if (user.role === "VIEWER") {
      return (
        item.href === "/admin" ||
        item.href === "/admin/questionnaires" ||
        item.href === "/admin/leads"
      );
    }
    return true;
  });

  return (
    <aside
      className="flex h-full w-[220px] flex-shrink-0 flex-col"
      style={{
        background: "linear-gradient(180deg, #0f172a 0%, #0c1526 60%, #0f172a 100%)",
        borderRight: "1px solid rgba(6,182,212,0.12)",
      }}
    >
      {/* Logo */}
      <div
        className="flex items-center px-5 py-5"
        style={{ borderBottom: "1px solid rgba(6,182,212,0.10)" }}
      >
        <Link href="/">
          <Logo />
        </Link>
      </div>

      {/* Back to site */}
      <div className="px-3 py-3">
        <Link
          href="/"
          className="flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-[12px] font-semibold transition-all duration-200"
          style={{
            background: "rgba(6,182,212,0.08)",
            border: "1px solid rgba(6,182,212,0.18)",
            color: "#22d3ee",
            fontFamily: "'Outfit', sans-serif",
          }}
        >
          <ExternalLink className="size-3.5" />
          Înapoi la Site
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex flex-1 flex-col gap-0.5 px-3 py-2">
        {filteredNavItems.map(({ href, label, icon: Icon, exact }) => {
          const active = isActive(href, exact);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "group flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-all duration-200",
                active
                  ? "text-white"
                  : "text-slate-400 hover:text-white hover:bg-white/5",
              )}
              style={
                active
                  ? {
                      background:
                        "linear-gradient(135deg, rgba(6,182,212,0.22) 0%, rgba(244,63,94,0.12) 100%)",
                      border: "1px solid rgba(6,182,212,0.28)",
                    }
                  : {}
              }
            >
              <Icon
                className={cn(
                  "size-4 shrink-0 transition-colors",
                  active ? "text-cyan-400" : "text-slate-500 group-hover:text-cyan-400"
                )}
              />
              <span style={{ fontFamily: "'Outfit', sans-serif" }}>{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User row */}
      <div
        className="flex items-center gap-2.5 px-3.5 py-4"
        style={{ borderTop: "1px solid rgba(6,182,212,0.10)" }}
      >
        <UserAvatar
          user={{ name: user?.name || null, image: user?.image || null }}
          className="size-8 border flex-shrink-0"
          style={{ borderColor: "rgba(6,182,212,0.25)" }}
        />
        <div className="min-w-0 flex-1">
          <p
            className="truncate text-[12px] font-bold text-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {user?.name ?? "Admin"}
          </p>
          <p
            className="truncate text-[11px] text-slate-400"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {user?.email}
          </p>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          title="Sign out"
          className="rounded-lg p-1.5 text-slate-500 transition-all hover:bg-rose-500/10 hover:text-rose-400"
        >
          <LogOut className="size-3.5" />
        </button>
      </div>
    </aside>
  );
}
