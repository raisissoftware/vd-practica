"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { Home } from "lucide-react";
import { Logo } from "@/components/shared/logo";

export default function ProjectSwitcher({ large = false }: { large?: boolean }) {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="h-8 w-28 animate-pulse rounded-lg bg-slate-700/50" />
    );
  }

  return (
    <Link href="/" className="flex items-center gap-2 group">
      <Logo />
    </Link>
  );
}
