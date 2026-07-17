"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { Loader2, ShieldCheck, ShieldAlert, MonitorSmartphone, KeyRound } from "lucide-react";
import { toggleTwoFactor, updatePassword } from "@/app/admin/settings/security-actions";
import { format } from "date-fns";
import { ro } from "date-fns/locale";

type SecurityLog = {
  id: string;
  event: string;
  ipAddress: string | null;
  userAgent: string | null;
  status: string;
  createdAt: Date;
};

interface SecurityProps {
  hasPassword: boolean;
  twoFactorEnabled: boolean;
  logs: SecurityLog[];
}

export function SecuritySettingsForm({ hasPassword, twoFactorEnabled, logs }: SecurityProps) {
  const [loading2FA, setLoading2FA] = useState(false);
  const [loadingPass, setLoadingPass] = useState(false);

  const handleToggle2FA = async () => {
    setLoading2FA(true);
    const result = await toggleTwoFactor();
    setLoading2FA(false);

    if (result.success) {
      toast.success(result.enabled ? "2FA has been enabled." : "2FA has been disabled.");
      if (result.enabled) {
        toast.info("A modal to scan QR code would appear here in a real Auth0/Clerk setup.");
      }
    } else {
      toast.error(result.error);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoadingPass(true);
    
    const formData = new FormData(e.currentTarget);
    const newPass = formData.get("newPassword") as string;
    const confirmPass = formData.get("confirmPassword") as string;

    if (newPass !== confirmPass) {
      toast.error("Passwords do not match.");
      setLoadingPass(false);
      return;
    }

    const result = await updatePassword(formData);
    setLoadingPass(false);

    if (result.success) {
      toast.success("Password updated successfully.");
      (e.target as HTMLFormElement).reset();
    } else {
      toast.error(result.error);
    }
  };

  return (
    <div className="space-y-8 max-w-3xl text-[#FFF9F1]">
      
      {/* 2FA Section */}
      <div className="rounded-2xl border border-[#F1E8DA] bg-white backdrop-blur-md p-6 shadow-warm-lg flex flex-col sm:flex-row gap-6 items-start justify-between">
        <div className="flex gap-4">
          <div className={`mt-1 flex size-10 shrink-0 items-center justify-center rounded-full ${twoFactorEnabled ? "bg-[#7FA34A]/25 text-[#7FA34A]" : "bg-[#FAF6EE] text-[#6C665F]/40 border border-[#F1E8DA]"}`}>
            {twoFactorEnabled ? <ShieldCheck className="size-5" /> : <ShieldAlert className="size-5" />}
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#3B352F]">Two-Factor Authentication (2FA)</h4>
            <p className="mt-1 text-sm text-[#6C665F]/60 max-w-md leading-relaxed">
              Add an extra layer of security to your account. When enabled, you will be required to enter a code from your authenticator app when logging in.
            </p>
          </div>
        </div>
        <button 
          onClick={handleToggle2FA}
          disabled={loading2FA}
          className={`shrink-0 rounded-xl px-4 py-2 text-sm font-bold transition-all focus:outline-none ${
            twoFactorEnabled 
              ? "border border-[#F1E8DA] bg-[#FAF6EE] text-[#3B352F] hover:bg-[#3E2723] hover:text-[#FFF9F1]" 
              : "bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] text-[#3B2502] hover:shadow-mango-sm hover:scale-[1.01] active:scale-[0.98]"
          }`}
        >
          {loading2FA ? <Loader2 className="size-4 animate-spin" /> : twoFactorEnabled ? "Disable 2FA" : "Enable 2FA"}
        </button>
      </div>

      {/* Password Section */}
      <div className="rounded-2xl border border-[#F1E8DA] bg-white backdrop-blur-md p-6 shadow-warm-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex size-8 items-center justify-center rounded-full bg-[#F7B44A]/10 text-[#F7B44A]">
            <KeyRound className="size-4" />
          </div>
          <h4 className="text-sm font-bold text-[#3B352F]">Change Password</h4>
        </div>

        <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-md">
          {hasPassword && (
            <div className="space-y-2">
              <label className="text-sm font-bold text-[#3B352F]">Current Password</label>
              <input required type="password" name="currentPassword" placeholder="••••••••" className="w-full rounded-xl border border-[#F1E8DA] bg-[#FAF6EE] px-3 py-2 text-sm text-[#3B352F] placeholder-[#6C665F]/30 focus:border-[#F7B44A]/50 focus:bg-white focus:outline-none transition-colors" />
            </div>
          )}
          <div className="space-y-2">
            <label className="text-sm font-bold text-[#3B352F]">New Password</label>
            <input required minLength={8} type="password" name="newPassword" placeholder="••••••••" className="w-full rounded-xl border border-[#F1E8DA] bg-[#FAF6EE] px-3 py-2 text-sm text-[#3B352F] placeholder-[#6C665F]/30 focus:border-[#F7B44A]/50 focus:bg-white focus:outline-none transition-colors" />
            <p className="text-[11px] text-[#6C665F]/60">Must be at least 8 characters long.</p>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-[#3B352F]">Confirm New Password</label>
            <input required type="password" name="confirmPassword" placeholder="••••••••" className="w-full rounded-xl border border-[#F1E8DA] bg-[#FAF6EE] px-3 py-2 text-sm text-[#3B352F] placeholder-[#6C665F]/30 focus:border-[#F7B44A]/50 focus:bg-white focus:outline-none transition-colors" />
          </div>
          <button 
            disabled={loadingPass}
            type="submit" 
            className="mt-2 flex items-center justify-center rounded-xl bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] px-6 py-2.5 text-sm font-bold text-[#3B2502] transition-all hover:shadow-mango-sm hover:scale-[1.01] active:scale-[0.98] disabled:opacity-70"
          >
            {loadingPass && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Update Password
          </button>
        </form>
      </div>

      {/* Security Logs Section */}
      <div className="rounded-2xl border border-[#F1E8DA] bg-white backdrop-blur-md shadow-warm-lg overflow-hidden">
        <div className="p-6 border-b border-[#F1E8DA] flex items-center gap-3 bg-[#F5EBE0]">
          <div className="flex size-8 items-center justify-center rounded-full bg-[#7FA34A]/10 text-[#7FA34A]">
            <MonitorSmartphone className="size-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#3B352F]">Recent Activity</h4>
            <p className="text-[13px] text-[#6C665F] mt-0.5">Your most recent security events and active sessions.</p>
          </div>
        </div>
        
        {logs.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#6C665F]/60">
            No recent activity found.
          </div>
        ) : (
          <div className="divide-y divide-[#4A3225]/20">
            {logs.map((log) => (
              <div key={log.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 px-6 hover:bg-white/[0.02] transition-colors">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-[#3B352F]">{log.event.replace(/_/g, " ")}</span>
                  <span className="text-xs text-[#6C665F]/60 mt-1">{log.userAgent || "Unknown Device"} • {log.ipAddress}</span>
                </div>
                <div className="mt-2 sm:mt-0 flex items-center gap-3 text-xs">
                  <span className={`px-2 py-0.5 rounded-full font-bold ${log.status === "SUCCESS" ? "bg-[#7FA34A]/25 text-[#7FA34A]" : "bg-rose-500/15 text-rose-300"}`}>
                    {log.status}
                  </span>
                  <span className="text-[#6C665F]/40 min-w-[120px] text-right">
                    {format(new Date(log.createdAt), "d MMM yyyy, HH:mm", { locale: ro })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
    </div>
  );
}
