// app/(protected)/admin/layout.tsx
// Full-screen admin shell — bypasses the generic (protected)/layout.tsx
// Uses its own dedicated sidebar so the admin area feels distinct.

import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/db";
import { AdminSidebar } from "@/components/admin/admin-sidebar";

export default async function AdminShellLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const sessionUser = await getCurrentUser();
  if (!sessionUser) {
    redirect("/login");
  }

  // Fetch fresh user data to verify status and role
  const dbUser = await prisma.user.findUnique({
    where: { id: sessionUser.id },
    select: { id: true, name: true, email: true, image: true, role: true, status: true },
  });

  if (
    !dbUser ||
    dbUser.status !== "ACTIVE" ||
    (dbUser.role !== "ADMIN" && dbUser.role !== "EDITOR" && dbUser.role !== "VIEWER")
  ) {
    redirect("/login");
  }

  return (
    <div
      className="flex h-screen w-full overflow-hidden"
      style={{ background: "linear-gradient(160deg, #f0fdfa 0%, #fff1f2 40%, #faf5ff 70%, #ecfeff 100%)" }}
    >
      <AdminSidebar user={dbUser} />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
