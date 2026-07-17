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
  { href: "/admin/settings",       label: "Settings",       icon: Settings },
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
    <aside className="flex h-full w-[220px] flex-shrink-0 flex-col border-r border-[#F1E8DA] bg-[#FAF6EE]">
      {/* Logo */}
      <div className="flex items-center border-b border-[#F1E8DA] px-4 py-5 bg-[#F5EBE0]">
        <Logo className="w-[160px] h-auto" />
      </div>

      <div className="px-4 py-3">
        <Link
          href="/"
          className="flex w-full items-center justify-center gap-2 rounded-none border border-[#3B352F] bg-white px-3 py-2 text-[12px] font-semibold text-[#3B352F] shadow-sm transition-all hover:bg-[#3B352F] hover:text-[#FFF9F1]"
        >
          <ExternalLink className="size-3.5" />
          Înapoi la Site
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex flex-1 flex-col gap-0.5 px-2.5 py-3">
        {filteredNavItems.map(({ href, label, icon: Icon, exact }) => {
          const active = isActive(href, exact);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2.5 rounded-none px-2.5 py-2 text-[13px] font-medium transition-all duration-150",
                active
                  ? "bg-[#7FA34A] text-white shadow-sm font-semibold"
                  : "text-[#6C665F] hover:bg-[#F5EBE0] hover:text-[#3B352F]",
              )}
            >
              <Icon
                className={cn("size-4 transition-colors", active ? "text-[#3B352F]" : "text-[#6C665F]/50")}
              />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* User row */}
      <div className="flex items-center gap-2.5 border-t border-[#F1E8DA] px-3.5 py-3 bg-[#F5EBE0]">
        <UserAvatar
          user={{ name: user?.name || null, image: user?.image || null }}
          className="size-8 border border-[#F1E8DA] flex-shrink-0"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-semibold text-[#3B352F]">
            {user?.name ?? "Admin"}
          </p>
          <p className="truncate text-[11px] text-[#6C665F]">{user?.email}</p>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          title="Sign out"
          className="rounded-none p-1.5 text-[#6C665F]/70 transition-colors hover:bg-[#FAF6EE] hover:text-[#3B352F]"
        >
          <LogOut className="size-3.5" />
        </button>
      </div>
    </aside>
  );
}
