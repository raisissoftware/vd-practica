import { redirect } from "next/navigation";

import { sidebarLinks } from "@/config/dashboard";
import { getCurrentUser } from "@/lib/session";
import { SearchCommand } from "@/components/dashboard/search-command";
import {
  DashboardSidebar,
  MobileSheetSidebar,
} from "@/components/layout/dashboard-sidebar";
import { ModeToggle } from "@/components/layout/mode-toggle";
import { UserAccountNav } from "@/components/layout/user-account-nav";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";

interface ProtectedLayoutProps {
  children: React.ReactNode;
}

export default async function Dashboard({ children }: ProtectedLayoutProps) {
  const user = await getCurrentUser();

  if (!user) redirect("/login");

  const filteredLinks = sidebarLinks.map((section) => ({
    ...section,
    items: section.items.filter(
      ({ authorizeOnly }) => !authorizeOnly || authorizeOnly === user.role,
    ),
  }));

  return (
    <div
      className="relative flex min-h-screen w-full"
      style={{ background: "linear-gradient(160deg, #f0fdfa 0%, #fff1f2 40%, #faf5ff 70%, #ecfeff 100%)" }}
    >
      <DashboardSidebar links={filteredLinks} />

      <div className="flex flex-1 flex-col min-w-0">
        {/* Top header bar */}
        <header
          className="sticky top-0 z-50 flex h-14 items-center px-4 lg:h-[60px] xl:px-6"
          style={{
            background: "rgba(255,255,255,0.82)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            borderBottom: "1px solid rgba(6,182,212,0.12)",
          }}
        >
          <div className="flex w-full items-center gap-x-3">
            <MobileSheetSidebar links={filteredLinks} />

            <div className="w-full flex-1">
              <SearchCommand links={filteredLinks} />
            </div>

            <ModeToggle />
            <UserAccountNav />
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 xl:px-6 xl:py-6">
          <div className="flex h-full max-w-7xl mx-auto flex-col gap-4 lg:gap-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
