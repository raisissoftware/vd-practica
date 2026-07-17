import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";

export const metadata = { title: "Notifications - Admin" };

export default async function NotificationsSettingsPage() {
  const sessionUser = await getCurrentUser();
  if (!sessionUser) redirect("/login");

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold tracking-tight text-[#3B352F]">Notifications</h3>
        <p className="text-sm text-[#6C665F] mt-1">
          Configure how you receive alerts and system emails.
        </p>
      </div>
      <div className="h-px bg-[#F1E8DA]" />
      
      <div className="rounded-none border border-[#F1E8DA] bg-white p-12 text-center shadow-sm">
        <h4 className="text-lg font-bold text-[#3B352F] mb-2">Notification Preferences</h4>
        <p className="text-[#6C665F] text-sm max-w-md mx-auto mb-6">
          Email and push notification settings will be available in the next platform update.
        </p>
        <button className="rounded-none bg-[#FAF6EE] border border-[#F1E8DA] px-4 py-2 text-sm font-bold text-[#6C665F]/40 cursor-not-allowed">
          Coming Soon
        </button>
      </div>
    </div>
  );
}
