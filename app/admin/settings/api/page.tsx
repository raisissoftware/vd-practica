import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";
import { Key } from "lucide-react";

export const metadata = { title: "API Settings - Admin" };

export default async function ApiSettingsPage() {
  const sessionUser = await getCurrentUser();
  if (!sessionUser) redirect("/login");

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold tracking-tight text-[#3B352F]">API Access</h3>
        <p className="text-sm text-[#6C665F] mt-1">
          Manage your API keys, webhooks, and external integrations.
        </p>
      </div>
      <div className="h-px bg-[#F1E8DA]" />
      
      <div className="rounded-none border border-[#F1E8DA] bg-white p-12 text-center shadow-sm">
        <div className="flex justify-center mb-4">
          <div className="flex size-12 items-center justify-center rounded-none bg-[#FAF6EE] text-[#6C665F]/60">
            <Key className="size-6" />
          </div>
        </div>
        <h4 className="text-lg font-bold text-[#3B352F] mb-2">Developer API</h4>
        <p className="text-[#6C665F] text-sm max-w-md mx-auto mb-6">
          API key generation and webhooks management is currently in closed beta.
        </p>
        <button className="rounded-none border border-[#705335] bg-[#705335] px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-[#5C4033] disabled:opacity-70">
          Request Early Access
        </button>
      </div>
    </div>
  );
}
